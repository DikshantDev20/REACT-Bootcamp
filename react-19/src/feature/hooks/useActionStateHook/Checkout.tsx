import { startTransition, useActionState, useEffect, useState } from "react";
import { addToCart, removeFromCart } from "./ActionStateHookApi";
import Total from "./Total";

type CartAction = "add" | "remove";

export default function Checkout() {
  const [activeAction, setActiveAction] = useState<CartAction | null>(null);

  const [count, dispatchAction, isPending] = useActionState(
    async (prevCount: number, action: CartAction): Promise<number> => {
      if (action === "add") {
        return await addToCart(prevCount);
      }
      return await removeFromCart(prevCount);
    },
    0,
  );

  useEffect(() => {
    if (!isPending) {
      setActiveAction(null);
    }
  }, [isPending]);

  function handleClick(action: CartAction) {
    setActiveAction(action);
    startTransition(() => {
      dispatchAction(action);
    });
  }

  return (
    <section className="px-6 pb-8">
      <h2 className="mb-2 text-2xl font-bold text-[#3b82f6]">
        useActionState + startTransition Demo
      </h2>
      <p className="mb-6 max-w-2xl text-sm leading-relaxed text-white">
        This checkout example uses{" "}
        <code className="text-[#61dafb]">useActionState</code> with{" "}
        <code className="text-[#61dafb]">startTransition</code> to add or remove
        tickets asynchronously while showing a pending state on the buttons.
      </p>

      <div className="w-full max-w-md rounded-sm border border-white p-5">
        <h3 className="mb-4 text-center text-base font-semibold text-white">
          Checkout
        </h3>

        <div className="rounded-lg bg-[#1e293b] p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-white">Eras Tour Ticket</p>
              <p className="mt-1 text-xs text-gray-400">VIP Concert Pass</p>
            </div>
            <span className="shrink-0 rounded-full bg-[#3b82f6]/20 px-3 py-1 text-xs font-semibold text-[#61dafb]">
              Qty: {count}
            </span>
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button
            type="button"
            onClick={() => handleClick("add")}
            disabled={isPending}
            className="flex-1 cursor-pointer rounded-sm bg-[#22c55e] px-4 py-2 text-sm font-extrabold uppercase text-white transition-colors hover:bg-[#16a34a] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isPending && activeAction === "add" ? "Adding..." : "Add Ticket"}
          </button>

          <button
            type="button"
            onClick={() => handleClick("remove")}
            disabled={isPending || count === 0}
            className="flex-1 cursor-pointer rounded-sm border border-red-500 bg-red-600/20 px-4 py-2 text-sm font-extrabold uppercase text-red-400 transition-colors hover:bg-red-600/40 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isPending && activeAction === "remove"
              ? "Removing..."
              : "Remove Ticket"}
          </button>
        </div>

        <hr className="my-5 border-gray-600" />

        <Total quantity={count} />
      </div>
    </section>
  );
}
