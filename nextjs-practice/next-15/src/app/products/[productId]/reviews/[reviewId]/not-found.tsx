"use client";

import { usePathname } from "next/navigation";

export default function NotFound() {
    const pathName = usePathname();
    const productId = pathName.split("/")[2];
    const reviewId = pathName.split("/")[4];
    
    return(
        <>
        <h1> Review Not Found</h1>  
        <p>The review {reviewId} for product {productId} was not found.</p>
        </>
    )
}