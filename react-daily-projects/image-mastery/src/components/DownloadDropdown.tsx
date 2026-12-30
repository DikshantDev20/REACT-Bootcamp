"use client";

import { ChevronDown, Download, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";

const FORMAT_OPTIONS = [
  { label: "PNG", mimeType: "image/png" },
  { label: "JPG", mimeType: "image/jpeg" },
  { label: "JPEG", mimeType: "image/jpeg" },
  { label: "WEBP", mimeType: "image/webp" },
] as const;

type DownloadDropdownProps = {
  onDownload: (mimeType: string) => void | Promise<void>;
  disabled?: boolean;
  processing?: boolean;
};

export function DownloadDropdown({
  onDownload,
  disabled = false,
  processing = false,
}: DownloadDropdownProps) {
  const [open, setOpen] = useState(false);
  const [downloading, setDownloading] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = async (mimeType: string, label: string) => {
    setDownloading(label);
    setOpen(false);
    await onDownload(mimeType);
    setDownloading(null);
  };

  const isDisabled = disabled || processing || !!downloading;

  return (
    <div ref={containerRef} className="relative inline-flex">
      <Button
        type="button"
        disabled={isDisabled}
        onClick={() => setOpen((prev) => !prev)}
        className="h-11 gap-2 rounded-xl bg-emerald-600 px-6 text-base font-medium text-white hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
      >
        {downloading ? (
          <Loader2 className="size-5 animate-spin" />
        ) : (
          <Download className="size-5" />
        )}
        {downloading ? `Exporting ${downloading}...` : "Download"}
        <ChevronDown
          className={cn(
            "size-4 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </Button>

      {open && (
        <div className="absolute top-full right-0 z-50 mt-2 min-w-[160px] overflow-hidden rounded-xl border border-border bg-popover p-1 shadow-xl animate-in fade-in-0 zoom-in-95">
          {FORMAT_OPTIONS.map((option) => (
            <button
              key={option.label}
              type="button"
              onClick={() => handleSelect(option.mimeType, option.label)}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-popover-foreground transition-colors hover:bg-muted"
            >
              <span>{option.label}</span>
              <span className="text-xs text-muted-foreground uppercase">
                .{option.mimeType.split("/")[1]}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
