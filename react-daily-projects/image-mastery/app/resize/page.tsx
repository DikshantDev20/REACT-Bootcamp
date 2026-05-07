"use client";

import { Upload, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function ResizePage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cleanup preview URL
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  // Handle file input
  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (!selected.type.startsWith("image/")) {
      setError("Please upload a valid image");
      return;
    }

    setError(null);

    const url = URL.createObjectURL(selected);
    setFile(selected);
    setPreview(url);
  };

  // Resize logic (high-quality)
  const resizeImage = async (
    file: File,
    width?: number,
    height?: number
  ): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);

      img.src = url;

      img.onload = () => {
        const originalWidth = img.width;
        const originalHeight = img.height;

        let targetWidth = width || 0;
        let targetHeight = height || 0;

        const ratio = originalWidth / originalHeight;

        // Maintain aspect ratio
        if (!targetWidth && targetHeight) {
          targetWidth = targetHeight * ratio;
        }
        if (!targetHeight && targetWidth) {
          targetHeight = targetWidth / ratio;
        }

        // If both empty, fallback to original
        if (!targetWidth && !targetHeight) {
          targetWidth = originalWidth;
          targetHeight = originalHeight;
        }

        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(url);
          return reject("Canvas not supported");
        }

        // ✅ High-quality scaling
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        // Dynamic quality
        const quality =
          targetWidth < originalWidth ? 0.85 : 0.95;

        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(url);

            if (!blob) return reject("Resize failed");
            resolve(blob);
          },
          "image/webp",
          quality
        );
      };

      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject("Image load error");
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

  // Handle resize submit
  const handleResize = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData(e.currentTarget);
    const width = Number(formData.get("width"));
    const height = Number(formData.get("height"));

    if (
      (width && width <= 0) ||
      (height && height <= 0)
    ) {
      setError("Width/Height must be positive numbers");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const resized = await resizeImage(file, width, height);

      downloadFile(resized, "resized.webp");
    } catch (err) {
      console.error(err);
      setError("Failed to resize image");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFile(null);
    setPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setError(null);
  };

  return (
    <section>
      <div className="min-h-screen bg-gray-200 py-8">
        <div className="mx-auto w-full max-w-3xl rounded-2xl bg-white p-8 shadow-lg">
          <h1 className="text-3xl font-bold">Image Resizer</h1>

          {preview ? (
            <div className="mt-6 flex flex-col gap-6">
              {/* Preview */}
              <div className="flex h-[340px] w-full items-center justify-center rounded-lg bg-neutral-300">
                <img
                  src={preview}
                  alt="Preview"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Error */}
              {error && (
                <p className="text-red-500 text-center">{error}</p>
              )}

              {/* Form */}
              <form
                className="flex flex-wrap items-center gap-3 rounded-lg bg-neutral-100 p-4"
                onSubmit={handleResize}
              >
                <input
                  name="width"
                  type="number"
                  placeholder="Width (optional)"
                  className="min-w-[120px] flex-1 rounded-lg border p-3"
                />
                <input
                  name="height"
                  type="number"
                  placeholder="Height (optional)"
                  className="min-w-[120px] flex-1 rounded-lg border p-3"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-2 rounded-lg bg-green-500 px-6 py-3 text-white hover:bg-green-600 disabled:opacity-50"
                >
                  {loading && (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  )}
                  {loading ? "Resizing..." : "Resize"}
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  className="rounded-lg bg-red-400 px-6 py-3 text-white hover:bg-red-500"
                >
                  Cancel
                </button>
              </form>
            </div>
          ) : (
            <div className="relative mt-6 flex h-[340px] w-full flex-col items-center justify-center gap-3 rounded-lg bg-neutral-300">
              <Upload className="h-16 w-16" />
              <p className="text-xl font-medium">Choose Image</p>

              <input
                type="file"
                accept="image/*"
                className="absolute inset-0 cursor-pointer opacity-0"
                onChange={handleImage}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}