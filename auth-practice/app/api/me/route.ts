    

import { NextResponse } from "next/server";

export const GET = async (request: Request) =>{
 return new NextResponse("Hey That's my server page",{
    status: 200,
 })   
}