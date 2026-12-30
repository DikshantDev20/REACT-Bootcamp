"use client";

import { useCallback, useRef, useState } from "react";

import {
  buildImagePayload,
  compressImage,
  convertImage,
  downloadImage,
  getExtensionForMimeType,
  type ImagePayload,
  type ProcessedImage,
} from "@/src/lib/imageProcessor";

export function useImageProcessor() {
  const [processing, setProcessing] = useState(false);
  const [compressedImage, setCompressedImage] = useState<ProcessedImage | null>(
    null
  );
  const [payload, setPayload] = useState<ImagePayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileRef = useRef<File | null>(null);
  const formatRef = useRef("");
  const mimeTypeRef = useRef("");
  const filenameRef = useRef("image");

  const registerFile = useCallback((file: File, format: string, mimeType: string) => {
    fileRef.current = file;
    formatRef.current = format;
    mimeTypeRef.current = mimeType;
    filenameRef.current = file.name.replace(/\.[^/.]+$/, "") || "image";
    setCompressedImage(null);
    setPayload(null);
    setError(null);
    canvasRef.current = null;
  }, []);

  const submit = useCallback(async () => {
    const file = fileRef.current;
    const format = formatRef.current;
    const mimeType = mimeTypeRef.current;

    if (!file || !format || !mimeType) return;

    setProcessing(true);
    setError(null);
    setCompressedImage(null);
    setPayload(null);
    canvasRef.current = null;

    try {
      const result = await compressImage(file, { mimeType });
      const imagePayload = buildImagePayload(
        result.processed,
        file,
        format,
        mimeType
      );

      canvasRef.current = result.canvas;
      setCompressedImage(result.processed);
      setPayload(imagePayload);

      console.log("Compressed image payload:", imagePayload);
      console.log("Payload file:", imagePayload.file);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong while compressing";
      setError(message);
    } finally {
      setProcessing(false);
    }
  }, []);

  const download = useCallback(
    async (targetMimeType: string) => {
      if (!canvasRef.current || !compressedImage) return;

      try {
        setError(null);
        const blob = await convertImage(canvasRef.current, targetMimeType);
        const extension = getExtensionForMimeType(targetMimeType);
        downloadImage(blob, `${filenameRef.current}-compressed.${extension}`);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Something went wrong while downloading";
        setError(message);
      }
    },
    [compressedImage]
  );

  const reset = useCallback(() => {
    setCompressedImage(null);
    setPayload(null);
    setError(null);
    canvasRef.current = null;
    fileRef.current = null;
    formatRef.current = "";
    mimeTypeRef.current = "";
    filenameRef.current = "image";
  }, []);

  return {
    processing,
    compressedImage,
    payload,
    error,
    registerFile,
    submit,
    download,
    reset,
  };
}
