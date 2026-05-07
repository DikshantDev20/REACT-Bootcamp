"use client";

import { auth } from "@/components/auth/auth";
import { appendFile } from "fs/promises";


export const fetchClient = async (url: string, options: RequestInit = {}) => {
    const session = await auth();

    console.log(`From the fetchClient ${JSON.stringify(session)}`);

    return fetch(url,{
        ...options,
        headers:{
            ...options.headers,
            ...auth(session && { Authorization: `Bearer ${session.accessToken}` }),
        }
    })
}


// refer the /app/fetch/page.tsx 