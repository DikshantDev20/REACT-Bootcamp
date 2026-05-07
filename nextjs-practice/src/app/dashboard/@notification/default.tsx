"use client";

import Link from "next/link";

const notifications = [
  {
    id: "1",
    title: "New bid on your listing",
    body: "Someone placed a bid on Organic Heirloom Tomatoes.",
    time: "2m ago",
  },
  {
    id: "2",
    title: "Shipment delivered",
    body: "Order #4821 was marked as delivered.",
    time: "1h ago",
  },
  {
    id: "3",
    title: "Price alert",
    body: "Maize futures moved 3% since your last check.",
    time: "Yesterday",
  },
];

export default function NotificationPage() {
  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
      <h2 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
        Notifications
      </h2>
      <p className="mt-0.5 text-sm text-neutral-500 dark:text-neutral-400">
        Latest updates for your dashboard
      </p>

      <ul className="mt-4 divide-y divide-neutral-100 dark:divide-neutral-800">
        {notifications.map((n) => (
          <li key={n.id} className="flex gap-3 py-3 first:pt-0">
            <span
              className="mt-1.5 size-2 shrink-0 rounded-full bg-emerald-500"
              aria-hidden
            />
            <div className="min-w-0 flex-1">
              <p className="font-medium text-neutral-900 dark:text-neutral-100">
                {n.title}
              </p>
              <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
                {n.body}
              </p>
            </div>
            <time className="shrink-0 text-xs text-neutral-400 dark:text-neutral-500">
              {n.time}
            </time>
          </li>
        ))}
      </ul>

      <div className="mt-4 border-t border-neutral-100 pt-3 dark:border-neutral-800">
        <Link
          href="/dashboard/archived"
          className="text-sm font-medium text-emerald-700 underline-offset-4 hover:text-emerald-800 hover:underline dark:text-emerald-400 dark:hover:text-emerald-300"
        >
          Archived
        </Link>
      </div>
    </section>
  );
}
