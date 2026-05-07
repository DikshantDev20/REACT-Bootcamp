"use client";

import { Download, PlusIcon, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

type CompressOptions = {
  maxWidth?: number;
  quality?: number;
  type?: string;
};

export default function Page() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cleanup preview URL (prevent memory leaks)
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  // Handle file input
  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    // Basic validation
    if (!selected.type.startsWith("image/")) {
      setError("Please upload a valid image file");
      return;
    }

    setError(null);

    const url = URL.createObjectURL(selected);
    setFile(selected);
    setPreview(url);
  };

  // Core compression logic (reusable)
  const compressImage = async (
    file: File,
    options?: CompressOptions
  ): Promise<Blob> => {
    const {
      maxWidth = 1200,
      quality = 0.7,
      type = "image/webp",
    } = options || {};

    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);

      img.src = url;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const scale = Math.min(1, maxWidth / img.width);

        canvas.width = img.width * scale;
        canvas.height = img.height * scale;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(url);
          return reject("Canvas not supported");
        }

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(url);

            if (!blob) return reject("Compression failed");
            resolve(blob);
          },
          type,
          quality
        );
      };

      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject("Failed to load image");
      };
    });
  };

  // Download helper
  const downloadFile = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();

    URL.revokeObjectURL(url);
  };

  // Compress + download handler
  const handleCompressImage = async () => {
    if (!file) return;

    try {
      setLoading(true);
      setError(null);

      const compressed = await compressImage(file, {
        maxWidth: 1200,
        quality: 0.6,
        type: "image/webp",
      });

      downloadFile(compressed, "compressed.webp");
    } catch (err) {
      console.error(err);
      setError("Something went wrong while compressing");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div className="min-h-screen w-full bg-neutral-400 py-12">
        <div className="mx-auto w-7/12 space-y-6 rounded-xl bg-white p-8 shadow-lg">
          <h1 className="text-center text-3xl font-bold">
            Image Compressor
          </h1>

          {/* Preview */}
          <div className="flex h-[340px] w-full items-center justify-center overflow-hidden rounded-lg bg-neutral-200">
            <img
              className="max-h-full max-w-full object-contain"
              src={
                preview ||
                "https://static.thenounproject.com/png/1077596-200.png"
              }
              alt="preview"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-center text-red-500">{error}</p>
          )}

          {/* Upload Button */}
          <button className="relative mx-auto flex cursor-pointer items-center gap-3 rounded-lg bg-blue-500 px-16 py-4 text-lg font-medium text-white transition-all hover:bg-blue-700 active:scale-95">
            <PlusIcon className="size-6" />
            Add Image
            <input
              type="file"
              accept="image/*"
              className="absolute left-0 top-0 h-full w-full cursor-pointer opacity-0"
              onChange={handleImage}
            />
          </button>

          {/* Download Button */}
          {file && (
            <button
              onClick={handleCompressImage}
              disabled={loading}
              className="mx-auto flex items-center gap-3 rounded-lg bg-rose-500 px-16 py-4 text-lg font-medium text-white transition-all hover:bg-rose-700 active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="size-6 animate-spin" />
              ) : (
                <Download className="size-6" />
              )}
              {loading ? "Compressing..." : "Download Image"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}