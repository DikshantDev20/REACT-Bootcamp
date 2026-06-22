import { notFound } from "next/navigation";

export default async function ReviewDetailPage({params}:
    {params: Promise<{productId : string; reviewId : string}>}
){
    const { productId , reviewId} = await params;

    if(parseInt(reviewId) > 100){
        notFound();
    }
    return(
        <>
        <h1>Detail about review {reviewId} for product {productId}</h1>
        </>
    )
}