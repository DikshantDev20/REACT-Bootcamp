
export default async function ProductDetailPage({params}:{
    params: Promise<{productId: string}>;
}) {
    const productId = (await params).productId;

    return(
        <>
            <h1>Detail about product {productId}</h1>
        </>
    )
}