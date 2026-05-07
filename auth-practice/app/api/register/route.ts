import { NextResponse } from "next/server";
import { createUser } from "@/queries/users";
import bcrypt from "bcryptjs";
import { DbConnect } from "@/lib/mongo";

export const POST = async(request: Request) =>{
    const { name, email, password } = await request.json();

    console.log(name, email, password );

    // create a DB connection
    await DbConnect();
    //Encrypt the password 
    const hashedPassword = await bcrypt.hash(password, 10);

    // Form a DB payload 
    const user = await createUser(name, email, hashedPassword);
    // update the DB 
    try{
            await user.save();
    }
    catch(error){
        console.error(error);
        return new NextResponse(JSON.stringify({ message: "Failed to register user" }), { status: 500 });
    }
    return new NextResponse(JSON.stringify({ message: "User registered successfully" }), { status: 201 });
}