type TotalProps = {
  quantity: number;
};

const TICKET_PRICE = 9999;

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
});

export default function Total({ quantity }: TotalProps) {
  const subtotal = quantity * TICKET_PRICE;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm text-gray-300">
        <span>
          {quantity} {quantity === 1 ? "ticket" : "tickets"} ×{" "}
          {formatter.format(TICKET_PRICE)}
        </span>
        <span>{formatter.format(subtotal)}</span>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-[#3b82f6]/40 bg-black/50 px-4 py-3">
        <span className="text-sm font-semibold uppercase tracking-wide text-white">
          Total
        </span>
        <span className="text-xl font-bold text-[#22c55e]">
          {formatter.format(subtotal)}
        </span>
      </div>
    </div>
  );
}
