"use client";

import {
  ArrowDownUp,
  CheckCircle2,
  ImageIcon,
  Loader2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";

import { DownloadDropdown } from "@/src/components/DownloadDropdown";
import { ImageUploader } from "@/src/components/ImageUploader";
import { Button } from "@/src/components/ui/button";
import { useImageProcessor } from "@/src/hooks/useImageProcessor";
import {
  formatFileSize,
  validateImageFile,
} from "@/src/lib/imageProcessor";
import { cn } from "@/src/lib/utils";

export default function Page() {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [imageFormat, setImageFormat] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const {
    processing,
    compressedImage,
    payload,
    error,
    registerFile,
    submit,
    download,
    reset,
  } = useImageProcessor();

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleUpload = (file: File) => {
    const validation = validateImageFile(file);

    if (!validation.valid) {
      setUploadError(validation.error);
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setUploadError(null);
    setPreview(URL.createObjectURL(file));
    setFileName(file.name);
    setImageFormat(validation.format.toUpperCase());
    registerFile(file, validation.format, validation.mimeType);
  };

  const handleReset = () => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setFileName(null);
    setImageFormat(null);
    setUploadError(null);
    reset();
  };

  const handleSubmit = () => {
    setUploadError(null);
    submit();
  };

  const displayError = uploadError ?? error;
  const hasImage = !!preview;
  const isReady = !!compressedImage && !processing;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 dark:from-background dark:via-background dark:to-emerald-950/20">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <header className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300">
            <Sparkles className="size-4" />
            Upload · Validate · Compress on submit
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Image Mastery
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Upload a valid image, preview instantly, then submit to compress and
            prepare the payload with the same file extension.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <section className="space-y-4">
            <div className="rounded-3xl border border-border/60 bg-card/80 p-5 shadow-sm backdrop-blur-sm sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Upload</h2>
                {hasImage && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleReset}
                    className="gap-1.5 text-muted-foreground"
                  >
                    <RotateCcw className="size-3.5" />
                    Reset
                  </Button>
                )}
              </div>

              <ImageUploader
                onUpload={handleUpload}
                onError={setUploadError}
                disabled={processing}
                hasImage={hasImage}
              />

              <p className="mt-3 text-xs text-muted-foreground">
                Max size: 50 MB · Accepted: JPG, JPEG, PNG, GIF · WEBP not allowed
              </p>

              {fileName && (
                <div className="mt-4 space-y-1 text-sm text-muted-foreground">
                  <p className="truncate">
                    <span className="font-medium text-foreground">File:</span>{" "}
                    {fileName}
                  </p>
                  {imageFormat && (
                    <p>
                      <span className="font-medium text-foreground">
                        Detected format:
                      </span>{" "}
                      .{imageFormat.toLowerCase()}
                    </p>
                  )}
                </div>
              )}

              {hasImage && (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={processing}
                  className="mt-5 h-11 w-full rounded-xl bg-indigo-600 text-base font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                  {processing ? (
                    <>
                      <Loader2 className="size-5 animate-spin" />
                      Compressing...
                    </>
                  ) : (
                    "Submit"
                  )}
                </Button>
              )}
            </div>

            {hasImage && (
              <div className="rounded-3xl border border-border/60 bg-card/80 p-5 shadow-sm backdrop-blur-sm sm:p-6">
                <h2 className="mb-4 text-lg font-semibold">Compression</h2>

                <div
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors",
                    processing
                      ? "border-amber-200 bg-amber-50 dark:border-amber-900/40 dark:bg-amber-950/30"
                      : isReady
                        ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900/40 dark:bg-emerald-950/30"
                        : "border-border bg-muted/40"
                  )}
                >
                  {processing ? (
                    <Loader2 className="size-5 shrink-0 animate-spin text-amber-600 dark:text-amber-400" />
                  ) : isReady ? (
                    <CheckCircle2 className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <ImageIcon className="size-5 shrink-0 text-muted-foreground" />
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">
                      {processing
                        ? "Compressing image..."
                        : isReady
                          ? "Compression complete"
                          : "Ready to compress"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {processing
                        ? "Processing in the background with the original format."
                        : isReady
                          ? "Payload is ready — check the browser console."
                          : "Click Submit to compress and build the payload."}
                    </p>
                  </div>
                </div>

                {processing && (
                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-amber-400 to-emerald-500" />
                  </div>
                )}

                {payload && (
                  <div className="mt-4 rounded-2xl border border-border/60 bg-muted/30 p-4 text-xs text-muted-foreground">
                    <p className="font-medium text-foreground">Payload ready</p>
                    <p className="mt-1">
                      Format: .{payload.format} · Size:{" "}
                      {formatFileSize(payload.compressedSize)} · Saved:{" "}
                      {payload.compressionRatio}%
                    </p>
                  </div>
                )}
              </div>
            )}
          </section>

          <section className="space-y-4">
            <div className="overflow-hidden rounded-3xl border border-border/60 bg-card/80 shadow-sm backdrop-blur-sm">
              <div className="flex h-[340px] items-center justify-center bg-muted/30 p-4 sm:h-[400px]">
                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="max-h-full max-w-full rounded-xl object-contain shadow-md"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-3 text-muted-foreground">
                    <div className="flex size-20 items-center justify-center rounded-2xl bg-muted">
                      <ImageIcon className="size-9 opacity-50" />
                    </div>
                    <p className="text-sm">Your preview will appear here</p>
                  </div>
                )}
              </div>

              {compressedImage && (
                <div className="grid grid-cols-2 gap-px border-t border-border/60 bg-border/60 sm:grid-cols-4">
                  <StatCard
                    label="Original"
                    value={formatFileSize(compressedImage.originalSize)}
                  />
                  <StatCard
                    label="Compressed"
                    value={formatFileSize(compressedImage.compressedSize)}
                    highlight
                  />
                  <StatCard
                    label="Saved"
                    value={`${compressedImage.compressionRatio}%`}
                    highlight
                  />
                  <StatCard
                    label="Dimensions"
                    value={`${compressedImage.width} × ${compressedImage.height}`}
                  />
                </div>
              )}
            </div>

            {displayError && (
              <div className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {displayError}
              </div>
            )}

            {hasImage && (
              <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-border/60 bg-card/80 p-5 shadow-sm backdrop-blur-sm sm:flex-row sm:p-6">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <ArrowDownUp className="size-4 shrink-0" />
                  <span>
                    {isReady
                      ? "Download or use the compressed payload from the console."
                      : "Submit to compress before downloading."}
                  </span>
                </div>

                <DownloadDropdown
                  onDownload={download}
                  disabled={!isReady}
                  processing={processing}
                />
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

function StatCard({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="bg-card px-4 py-4">
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </p>
      <p
        className={cn(
          "mt-1 text-lg font-semibold",
          highlight ? "text-emerald-600 dark:text-emerald-400" : "text-foreground"
        )}
      >
        {value}
      </p>
    </div>
  );
}
