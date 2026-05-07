"use client";

import Link from "next/link";

const archivedNotifications = [
  {
    id: "a1",
    title: "Account verification complete",
    body: "Your seller profile passed review on March 12.",
    time: "Mar 12",
  },
  {
    id: "a2",
    title: "Weekly digest",
    body: "Summary: 4 new messages, 2 completed orders.",
    time: "Mar 8",
  },
  {
    id: "a3",
    title: "Listing expired",
    body: "Spring Wheat — Lot 09 listing ended without a sale.",
    time: "Feb 28",
  },
];

export default function ArchivedPage() {
  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
      <h2 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
        Archived notifications
      </h2>
      <p className="mt-0.5 text-sm text-neutral-500 dark:text-neutral-400">
        Older updates kept for your records
      </p>

      <ul className="mt-4 divide-y divide-neutral-100 dark:divide-neutral-800">
        {archivedNotifications.map((n) => (
          <li key={n.id} className="flex gap-3 py-3 first:pt-0">
            <span
              className="mt-1.5 size-2 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500"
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
          href="/dashboard"
          className="text-sm font-medium text-emerald-700 underline-offset-4 hover:text-emerald-800 hover:underline dark:text-emerald-400 dark:hover:text-emerald-300"
        >
          ← Back to dashboard
        </Link>
      </div>
    </section>
  );
}
