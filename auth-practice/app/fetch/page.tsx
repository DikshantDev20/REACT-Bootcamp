"use client";

import { fetchClient } from "@/services/fetch-client";

export default async function FetchPage() {

    const res = await fetchClient('http://localhost:3000/api/hello', {
        headers: {
            "Content-Type": "application/json",
        },
    });

    if(!res.ok){
        if(res.status === 403){
            alert("Token Expired");
        }
    }

    const users = await res.json() ?? [];
    console.log(users);
        return(
        <>
        
        </>
    )
}