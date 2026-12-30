"use client";

import { CloudUpload } from "lucide-react";
import { useCallback, useRef, useState } from "react";

import { cn } from "@/src/lib/utils";

type ImageUploaderProps = {
  onUpload: (file: File) => void;
  onError?: (message: string) => void;
  disabled?: boolean;
  hasImage?: boolean;
};

export function ImageUploader({
  onUpload,
  onError,
  disabled = false,
  hasImage = false,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(
    (file: File | undefined) => {
      if (!file || disabled) return;

      if (!file.type.startsWith("image/")) {
        onError?.("Please upload a valid image file");
        return;
      }

      onUpload(file);
    },
    [disabled, onError, onUpload]
  );

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleFile(event.dataTransfer.files?.[0]);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "group relative flex min-h-[240px] cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-8 transition-all duration-300",
        isDragging
          ? "scale-[1.01] border-indigo-500 bg-indigo-100/60 dark:border-indigo-400 dark:bg-indigo-950/40"
          : "border-indigo-300/80 bg-indigo-50/50 hover:border-indigo-400 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-950/20 dark:hover:border-indigo-600 dark:hover:bg-indigo-950/30",
        disabled && "pointer-events-none opacity-60"
      )}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          inputRef.current?.click();
        }
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/jpg,image/gif,.png,.jpg,.jpeg,.gif"
        className="hidden"
        onChange={handleInputChange}
        disabled={disabled}
      />

      <div
        className={cn(
          "flex size-16 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-300 dark:bg-indigo-950/60",
          isDragging
            ? "text-indigo-600 dark:text-indigo-300"
            : "text-indigo-300 group-hover:text-indigo-500 dark:text-indigo-500 dark:group-hover:text-indigo-300"
        )}
      >
        <CloudUpload className="size-8" strokeWidth={2} />
      </div>

      <p className="text-base font-medium text-slate-500 dark:text-slate-300">
        {hasImage ? "Drag & Drop a new file here" : "Drag & Drop your files here"}
      </p>

      <p className="text-sm font-semibold tracking-wide text-slate-400 dark:text-slate-500">
        OR
      </p>

      <span
        className="pointer-events-none inline-flex items-center justify-center rounded-lg bg-indigo-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors group-hover:bg-indigo-600"
        tabIndex={-1}
      >
        Browse Files
      </span>
    </div>
  );
}
