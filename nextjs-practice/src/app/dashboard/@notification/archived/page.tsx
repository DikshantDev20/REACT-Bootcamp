"use client";

import Link from "next/link";

const archivedNotifications = [
  {
    id: "a1",
    title: "Listing expired",
    body: "Your auction for Mixed Greens ended without a sale.",
    time: "Mar 2",
  },
  {
    id: "a2",
    title: "Payment reminder",
    body: "Invoice #9912 was settled and moved to history.",
    time: "Feb 18",
  },
  {
    id: "a3",
    title: "System maintenance",
    body: "Scheduled downtime completed successfully.",
    time: "Jan 5",
  },
];

export default function ArchivedPage() {
  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
      <h2 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
        Archived notifications
      </h2>
      <p className="mt-0.5 text-sm text-neutral-500 dark:text-neutral-400">
        Older messages kept for your records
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
          className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-400"
        >
          Default
        </Link>
      </div>
    </section>
  );
}
