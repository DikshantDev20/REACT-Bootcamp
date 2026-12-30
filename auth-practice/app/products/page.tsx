import Link from "next/link";
import { productData } from "@/data/productData";
import { auth } from "@/components/auth/auth";
import { PersistSessionEmail } from "@/components/persist-session-email";

export default async function ProductsPage() {
  const session = await auth();

  return (
    <main className="mx-auto mt-10 max-w-5xl px-6">
      <PersistSessionEmail email={session?.user?.email} />
      <h1 className="text-3xl font-bold text-slate-900">Products</h1>
      <p className="mt-2 text-slate-600">
        Click any product card to view full details.
      </p>
      {session?.user?.email ? (
        <p className="mt-1 text-sm text-slate-500">Signed in as {session.user.email}</p>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {productData.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="text-3xl">{product.icon}</div>
            <h2 className="mt-3 text-xl font-semibold text-slate-800">
              {product.name}
            </h2>
            <p className="mt-1 text-base text-slate-700">
              ${product.price.toFixed(2)}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
