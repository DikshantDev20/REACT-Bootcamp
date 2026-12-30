export type ProcessedImage = {
  blob: Blob;
  width: number;
  height: number;
  originalSize: number;
  compressedSize: number;
  compressionRatio: number;
};

export type ImagePayload = {
  file: File;
  blob: Blob;
  format: string;
  mimeType: string;
  originalSize: number;
  compressedSize: number;
  compressionRatio: number;
  width: number;
  height: number;
};

export type CompressOptions = {
  maxWidth?: number;
  quality?: number;
  mimeType?: string;
};

export type CompressionResult = {
  processed: ProcessedImage;
  canvas: HTMLCanvasElement;
};

export type ValidationResult =
  | { valid: true; format: string; mimeType: string }
  | { valid: false; error: string };

export const MAX_FILE_SIZE = 50 * 1024 * 1024;

const ALLOWED_EXTENSIONS = new Set(["jpg", "jpeg", "png", "gif"]);

const EXTENSION_TO_MIME: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
};

const MIME_EXTENSIONS: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
};

const QUALITY_BY_MIME: Record<string, number> = {
  "image/jpeg": 0.85,
  "image/png": 1,
  "image/webp": 0.75,
  "image/gif": 0.85,
};

const DEFAULT_MAX_WIDTH = 1920;
const DEFAULT_QUALITY = 0.75;

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  );
  const value = bytes / Math.pow(1024, index);
  return `${value < 10 && index > 0 ? value.toFixed(1) : Math.round(value)} ${units[index]}`;
}

export function getFileExtension(filename: string): string {
  return filename.split(".").pop()?.toLowerCase() ?? "";
}

export function getMimeTypeFromExtension(extension: string): string {
  return EXTENSION_TO_MIME[extension] ?? "";
}

export function getExtensionForMimeType(mimeType: string): string {
  return MIME_EXTENSIONS[mimeType] ?? "img";
}

export function validateImageFile(file: File): ValidationResult {
  if (!file.type.startsWith("image/")) {
    return { valid: false, error: "Please upload a valid image file." };
  }

  const format = getFileExtension(file.name);

  if (format === "webp" || file.type === "image/webp") {
    return {
      valid: false,
      error: "WEBP format is not accepted. Please upload JPG, JPEG, or PNG.",
    };
  }

  if (!ALLOWED_EXTENSIONS.has(format)) {
    return {
      valid: false,
      error: "Only JPG, JPEG, PNG, and GIF formats are accepted.",
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `File size must not exceed 50 MB. Your file is ${formatFileSize(file.size)}.`,
    };
  }

  const mimeType = getMimeTypeFromExtension(format) || file.type;

  return { valid: true, format, mimeType };
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Failed to load image"));
    };

    img.src = url;
  });
}

function drawToCanvas(
  img: HTMLImageElement,
  maxWidth: number
): HTMLCanvasElement {
  const scale = Math.min(1, maxWidth / img.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas;
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality?: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Failed to convert image"));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

export async function compressImage(
  file: File,
  options?: CompressOptions
): Promise<CompressionResult> {
  const { maxWidth = DEFAULT_MAX_WIDTH, quality = DEFAULT_QUALITY } =
    options ?? {};

  const format = getFileExtension(file.name);
  const mimeType =
    options?.mimeType ?? getMimeTypeFromExtension(format) ?? file.type;

  const img = await loadImage(file);
  const canvas = drawToCanvas(img, maxWidth);
  const blob = await canvasToBlob(
    canvas,
    mimeType,
    QUALITY_BY_MIME[mimeType] ?? quality
  );

  const originalSize = file.size;
  const compressedSize = blob.size;
  const compressionRatio =
    originalSize > 0
      ? Math.round(((originalSize - compressedSize) / originalSize) * 100)
      : 0;

  return {
    canvas,
    processed: {
      blob,
      width: canvas.width,
      height: canvas.height,
      originalSize,
      compressedSize,
      compressionRatio: Math.max(0, compressionRatio),
    },
  };
}

export async function convertImage(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality?: number
): Promise<Blob> {
  const resolvedQuality = quality ?? QUALITY_BY_MIME[mimeType] ?? 0.85;
  return canvasToBlob(canvas, mimeType, resolvedQuality);
}

export function buildImagePayload(
  processed: ProcessedImage,
  originalFile: File,
  format: string,
  mimeType: string
): ImagePayload {
  const baseName = originalFile.name.replace(/\.[^/.]+$/, "") || "image";
  const file = new File([processed.blob], `${baseName}.${format}`, {
    type: mimeType,
    lastModified: Date.now(),
  });

  return {
    file,
    blob: processed.blob,
    format,
    mimeType,
    originalSize: processed.originalSize,
    compressedSize: processed.compressedSize,
    compressionRatio: processed.compressionRatio,
    width: processed.width,
    height: processed.height,
  };
}

export function downloadImage(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
