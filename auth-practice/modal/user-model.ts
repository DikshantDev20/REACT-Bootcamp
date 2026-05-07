import { Schema } from "mongoose";
import mongoose from "mongoose";


const userSchema = new Schema({
    name:{
        required: true,
        type: String,
    },
    email:{
        required: true,
        type: String,
        unique: true,
    },
    password:{
        required: true,
        type: String,
    },
createdAt:{
    type: Date,
    default: Date.now,
},
updatedAt:{
    type: Date,
    default: Date.now,
},
})


export const User = mongoose.model("users", userSchema);