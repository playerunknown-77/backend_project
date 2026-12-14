import {User} from "../models/user.model.js"
import { Project } from "../models/project.model.js"
import { ProjectMember } from "../models/projectmember.model.js"
import {ApiResponse} from "../utils/api_response.js"
import {ApiError} from "../utils/api_error.js"
import {asyncHandler} from "../utils/async-handler.js" 
import mongoose from "mongoose"
import { AvailableUserRole, UserRoleEnum } from "../utils/constants.js"

const getProjects = asyncHandler(async (req, res) => {
  const projects = await ProjectMember.aggregate([
    // 1. Find all memberships for the logged-in user
    {
      $match: {
        user: new mongoose.Types.ObjectId(req.user._id),
      },
    },
    // 2. Join with the 'projects' collection
    {
      $lookup: {
        from: "projects",
        localField: "project",
        foreignField: "_id",
        as: "project",
        pipeline: [
          // 2a. Inside each project, look up all its members
          {
            $lookup: {
              from: "projectmembers",
              localField: "_id",
              foreignField: "project",
              as: "projectmembers",
            },
          },
          // 2b. Count how many members were found
          {
            $addFields: {
              members: {
                $size: "$projectmembers",
              },
            },
          },
          // 2c. Remove the raw projectmembers array
          {
            $project: {
              projectmembers: 0,
            },
          },
        ],
      },
    },
    // 3. Unwrap the 'project' array into a single object
    {
      $unwind: "$project",
    },
    // 4. Send back only the fields the frontend needs
    {
      $project: {
        project: {
          _id: 1,
          name: 1,
          description: 1,
          members: 1,
          createdAt: 1,
          createdBy: 1,
        },
        role: 1,
        _id: 0,
      },
    },
  ]);

  return res
    .status(200)
    .json(new ApiResponse(200, projects, "Projects fetched successfully"));
});

const getProjectById = asyncHandler(async (req,res)=>{
    const {projectId} = req.params
    const project= await Project.findById(projectId)

    if(!project){
        throw new ApiError(404,"Project not found");
    }

    return res
    .status(200)
    .json(new ApiResponse (200,project,"Project fetched successfully"))
});

const createProject = asyncHandler(async (req,res)=>{
     const { name,description }= req.body
     const project = await Project.create({
        name,
        description,
        createdBy: new mongoose.Types.ObjectId(req.user_id)
     });
     await ProjectMember.create(
        {
            user: new mongoose.Types.ObjectId(req.user._id),
            project: new mongoose.Types.ObjectId(project._id),
            role: UserRoleEnum.ADMIN
        }
     )

     return res
     .status(201)
     .json(new ApiResponse(201, project, "Project created successfully"))
})

const updateProject = asyncHandler(async (req,res)=>{
    const {name,description} = req.body
    const {projectId} = req.params
     const project=await Project.findByIdAndUpdate(
        projectId,
        {
            name,
            description
        },
        {new:true}
     )
     if(!project){
        throw new ApiError(404,"Project not found")
     }
     return res
     .status(200)
     .json(new ApiResponse(200,project,"project updated successfully"))
});

const deleteProject = asyncHandler(async (req,res)=>{
    const {projectId} = req.params
    const project = await Project.findByIdAndDelete(projectId)
    if(!project){
        throw new ApiError(404,"Project not found")
     }
     return res
     .status(200)
     .json(new ApiResponse(200,project,"project deleted successfully"))
})

const addMembersToProject = asyncHandler(async (req,res)=>{
    const {email,role} = req.body
    const {projectId} = req.params
    const user = await User.findOne({email})

    if(!user){
        throw new ApiError(404,"User does not exist")
    }
    await ProjectMember.findByIdAndUpdate({
        user:new mongoose.Types.ObjectId(user._id),
        project:new mongoose.Types.ObjectId(projectId)
    },{
        user:new mongoose.Types.ObjectId(user._id),
        project:new mongoose.Types.ObjectId(projectId),
        role: role
    },{
        new:true,
        upsert:true
    })
    return res
    .status(200)
    .json(new ApiResponse (200,project,"Members added successfully"))
});

const getProjectMembers = asyncHandler(async (req,res)=>{
    const {projectId} = req.params
    const project = await Project.findById(projectId)

    if(!project){
        throw new ApiError(404,"Project not found");
    }

    const ProjectMembers = await ProjectMember.aggregate([
        {
            $match:{
                project: new mongoose.Types.ObjectId(projectId),
            }
        },{
            $lookup:{
                from:"users",
                localField:"user",
                foreignField:"_id",
                as:"user",
                pipeline:[
                    {
                        $project:{
                            _id:1,
                            username:1,
                            fullname:1,
                            avatar:1
                        }
                    }
                ]
            }
        },{
            $addFields:{
                user:{
                    $arrayElemAt: ["$user",0]
                }
            }
        },{
            $project:{
                project:1,
                user:1,
                role:1,
                createdAt:1,
                updatedAt:1,
                _id:0
            }
        }
    ]);
    return res
    .status(200)
    .json(new ApiResponse(200, projectmembers,"project members fetched"))
});

const updateMemberRole = asyncHandler(async (req,res)=>{
    const {projectId,userId} = req.params
    const {newRole} = req.body

    if(!AvailableUserRole.includes(newRole)){
        throw new ApiError(400,"Invalid Role")
    }
    let ProjectMember =await ProjectMember.findOne({
        project:new mongoose.Types.ObjectId(projectId),
        user:new mongoose.Types.ObjectId(userId)
    })
     if(ProjectMember){
        throw new ApiError(400,"Project member not found")
    }
    projectMember =await ProjectMember.findByIdAndUpdate(
        ProjectMember._id,
        {
            role:newRole
        },
        {new:true}
    )
    return res
    .status(200)
    .json(new ApiResponse(200,projectMember,"Project members role updated"))
});

const deleteMember = asyncHandler(async (req,res)=>{
     const {projectId,userId} = req.params
    
    let ProjectMember =await ProjectMember.findOne({
        project:new mongoose.Types.ObjectId(projectId),
        user:new mongoose.Types.ObjectId(userId)
    })
     if(!ProjectMember){
        throw new ApiError(400,"Project member not found")
    }
    projectMember =await ProjectMember.findByIdAndDelete(
        ProjectMember._id,
        
    )
    return res
    .status(200)
    .json(new ApiResponse(200,projectMember,"Project members role deleted"))
})

export {
    addMembersToProject,
    createProject,
    deleteMember,
    deleteProject,
    updateMemberRole,
    updateProject,
    getProjectById,
    getProjects,
    getProjectMembers
}