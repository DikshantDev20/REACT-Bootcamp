"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { use, useMemo, useState } from "react";
import { productData } from "@/data/productData";

type CheckoutPageProps = {
  params: Promise<{ id: string }>;
};

export default function CheckoutPage({ params }: CheckoutPageProps) {
  const { id } = use(params);
  const product = productData.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const [quantity, setQuantity] = useState(1);
  const [giftWrap, setGiftWrap] = useState(false);
  const [message, setMessage] = useState("");

  const total = useMemo(() => {
    const basePrice = product.price * quantity;
    const giftFee = giftWrap ? 5 : 0;
    return basePrice + giftFee;
  }, [giftWrap, product.price, quantity]);

  return (
    <main className="mx-auto mt-10 max-w-3xl px-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Checkout</h1>
        <p className="mt-2 text-slate-600">
          You are buying: <span className="font-semibold">{product.name}</span>{" "}
          {product.icon}
        </p>

        <div className="mt-6 grid gap-4 rounded-lg bg-slate-50 p-4">
          <label className="text-sm font-medium text-slate-700" htmlFor="quantity">
            Quantity
          </label>
          <input
            id="quantity"
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
            className="w-28 rounded-md border border-slate-300 px-3 py-2"
          />

          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={giftWrap}
              onChange={(e) => setGiftWrap(e.target.checked)}
            />
            Add gift wrap (+$5.00)
          </label>

          <label className="text-sm font-medium text-slate-700" htmlFor="message">
            Gift message (optional)
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="min-h-24 rounded-md border border-slate-300 px-3 py-2"
            placeholder="Write your message..."
          />
        </div>

        <div className="mt-6 space-y-1 text-slate-700">
          <p>Unit price: ${product.price.toFixed(2)}</p>
          <p>Quantity: {quantity}</p>
          <p className="text-lg font-semibold">Total: ${total.toFixed(2)}</p>
        </div>

        <div className="mt-6 flex gap-3">
          <button className="rounded-md bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700">
            Place Order
          </button>
          <Link
            href={`/products/${product.id}`}
            className="rounded-md border border-slate-300 px-4 py-2 text-slate-700"
          >
            Back to Product
          </Link>
        </div>
      </div>
    </main>
  );
}
