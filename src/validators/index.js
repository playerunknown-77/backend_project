import { body } from "express-validator";
import { AvailableUserRole } from "../utils/constants.js";


const userRegisterValidator = () => {
    return [
        body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Email is invalid"),
        body("username")
        .trim()
        .notEmpty()
        .withMessage("Username is required")
        .isLowercase()
        .withMessage("Provide username in lowercase")
        .isLength({min: 3})
        .withMessage("Username atleast 3 charachters long"),
        body("password")
        .trim()
        .notEmpty()
        .withMessage("Password is required"),
        body("fullname")
        .optional()
        .trim()
    ]
};
const userLoginValidator = () => {
    return[
        body("email").optional().isEmail().withMessage("Email is Invalid"),
        body("password").notEmpty().withMessage("password is required")
    ]
}
const userChangeCurrentPasswordValidator = () =>{
    return [
        body("oldPassword").notEmpty().withMessage("oldPassword is required"),
        body("newPassword").notEmpty().withMessage("oldPassword is required"),
    ]; 
}
const userForgotPasswordValidator = () =>{
    return [
        body("email")
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Email is invalid")
    ];
}
const userResetPasswordValidator = () =>{
    return [
        body("newPassword")
        .notEmpty()
        .withMessage("Password is required")
    ];
}
const createProjectValidator = () =>{
    return [
        body("name").notEmpty().withMessage("Name is required"),
        body("description").optional()
    ];
}
const addMembertoProjectValidator = () =>{
    return [
        body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Email is invalid"),
        body("role")
        .notEmpty()
        .withMessage("Role is required")
        .isIn(AvailableUserRole)
        .withMessage("Role is Invalid")
    ]
}

export{ userRegisterValidator,
        userLoginValidator,
        userChangeCurrentPasswordValidator,
        userForgotPasswordValidator,
        userResetPasswordValidator,
        createProjectValidator,
        addMembertoProjectValidator}