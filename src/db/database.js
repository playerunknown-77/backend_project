import mongoose from "mongoose";

const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log(" MongoDB is connected");
        
    } catch (error) {
         console.error("MongoDB connection failed!");
        console.error("Error message:", error.message);
        throw error;
    }    
}

export default connectDB