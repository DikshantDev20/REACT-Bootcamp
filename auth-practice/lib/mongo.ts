import mongoose from "mongoose";

export async function DbConnect(){
    try{
        // const conn = await mongoose.connect(process.env.MONGODB_URI as string);
        // return conn;
    }
    catch(error){
        console.error(error);
        throw new Error("Failed to connect to MongoDB");
    }
}