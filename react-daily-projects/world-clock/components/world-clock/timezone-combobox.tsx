"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import type { CountryTimezone } from "@/data/data";
import { WORLD_TIMEZONES } from "@/data/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

type Props = {
  value: CountryTimezone;
  onChange: (item: CountryTimezone) => void;
};

function matchesQuery(item: CountryTimezone, q: string) {
  const s = q.trim().toLowerCase();
  if (!s) return true;
  return (
    item.country.toLowerCase().includes(s) ||
    item.code.toLowerCase().includes(s) ||
    item.timezone.toLowerCase().includes(s)
  );
}

export default function TimezoneCombobox({ value, onChange }: Props) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(
    () => WORLD_TIMEZONES.filter((item) => matchesQuery(item, query)),
    [query],
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="h-10 w-full max-w-md justify-between font-normal"
        >
          <span className="truncate">{value.country}</span>
          <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-(--radix-popover-trigger-width) p-0" align="start">
        <div className="flex flex-col gap-0">
          <div className="border-b border-border p-2">
            <Input
              placeholder="Search country, code, or timezone..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-9"
            />
          </div>
          <ul
            className="max-h-[min(320px,50vh)] overflow-y-auto overflow-x-hidden p-1"
            role="listbox"
          >
            {filtered.length === 0 ? (
              <li className="px-2 py-6 text-center text-sm text-muted-foreground">
                No match found.
              </li>
            ) : (
              filtered.map((item) => (
                <li key={`${item.code}-${item.timezone}`}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={item.country === value.country}
                    className={cn(
                      "flex w-full cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground",
                      item.country === value.country && "bg-accent/80",
                    )}
                    onClick={() => {
                      onChange(item);
                      setOpen(false);
                      setQuery("");
                    }}
                  >
                    <Check
                      className={cn(
                        "size-4 shrink-0",
                        item.country === value.country
                          ? "opacity-100"
                          : "opacity-0",
                      )}
                    />
                    <span className="min-w-0 flex-1 truncate">
                      {item.country}
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </PopoverContent>
    </Popover>
  );
}
