import Link from "next/link";
import { notFound } from "next/navigation";
import { productData } from "@/data/productData";

type ProductDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const product = productData.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto mt-10 max-w-3xl px-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="text-4xl">{product.icon}</div>
        <h1 className="mt-3 text-3xl font-bold text-slate-900">{product.name}</h1>
        <p className="mt-2 text-lg font-medium text-slate-700">
          Price: ${product.price.toFixed(2)}
        </p>

        <div className="mt-6 space-y-2 text-slate-700">
          <p>
            <span className="font-semibold">Manufacturer:</span>{" "}
            {product.manufacturer}
          </p>
          <p>
            <span className="font-semibold">Color:</span> {product.color}
          </p>
          <p>
            <span className="font-semibold">Details:</span> {product.details}
          </p>
        </div>

        <div className="mt-7 flex items-center gap-3">
          <Link
            href={`/product/${product.id}/checkout`}
            className="rounded-md bg-black px-4 py-2 text-white hover:opacity-90"
          >
            Buy Me
          </Link>
          <Link
            href="/products"
            className="rounded-md border border-slate-300 px-4 py-2 text-slate-700"
          >
            Back to Products
          </Link>
        </div>
      </div>
    </main>
  );
}
