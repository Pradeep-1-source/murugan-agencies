"use client";

import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Check,
  GripVertical,
  ImagePlus,
  Loader2,
  Trash2,
  UploadCloud,
} from "lucide-react";
import type { ProductGalleryItem } from "@/types";
import { cn } from "@/lib/utils";

const ACCEPTED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

interface PendingUploadPreview {
  id: string;
  name: string;
  previewUrl: string;
  sizeBytes: number;
}

interface ProductImageGalleryManagerProps {
  productName: string;
  coverUrl: string;
  coverAlt: string;
  galleryItems: ProductGalleryItem[];
  onChange: (next: {
    coverUrl: string;
    coverAlt: string;
    galleryItems: ProductGalleryItem[];
  }) => void;
}

function uploadWithProgress(
  formData: FormData,
  onProgress: (percent: number) => void
): Promise<{ uploaded?: { url: string; alt: string }[]; error?: string }> {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/upload");

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && event.total > 0) {
        const pct = Math.min(99, Math.round((event.loaded / event.total) * 100));
        onProgress(pct);
      }
    };

    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText || "{}") as {
          uploaded?: { url: string; alt: string }[];
          error?: string;
        };
        if (xhr.status >= 200 && xhr.status < 300 && data.uploaded) {
          onProgress(100);
          resolve(data);
        } else {
          resolve({ error: data.error || `Upload failed (${xhr.status}).` });
        }
      } catch {
        resolve({ error: "Invalid server response during image upload." });
      }
    };

    xhr.onerror = () => {
      resolve({ error: "Network error while uploading image files." });
    };

    xhr.send(formData);
  });
}

export function ProductImageGalleryManager({
  productName,
  coverUrl,
  coverAlt,
  galleryItems,
  onChange,
}: ProductImageGalleryManagerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dropActive, setDropActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [pendingPreviews, setPendingPreviews] = useState<PendingUploadPreview[]>([]);
  const [uploadFeedback, setUploadFeedback] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);

  useEffect(() => {
    return () => {
      for (const p of pendingPreviews) {
        URL.revokeObjectURL(p.previewUrl);
      }
    };
  }, [pendingPreviews]);

  const processFiles = async (rawFiles: File[]) => {
    if (rawFiles.length === 0 || uploading) return;

    const validFiles: File[] = [];
    const errors: string[] = [];

    for (const file of rawFiles) {
      if (!ACCEPTED_TYPES.has(file.type)) {
        errors.push(
          `"${file.name}" skipped — only JPG, JPEG, PNG, and WebP images are allowed.`
        );
        continue;
      }
      if (file.size > MAX_BYTES) {
        errors.push(`"${file.name}" skipped — exceeds the 5 MB file size limit.`);
        continue;
      }
      validFiles.push(file);
    }

    if (validFiles.length === 0) {
      setUploadFeedback({
        type: "err",
        text: errors.join(" "),
      });
      return;
    }

    if (validFiles.length > 10) {
      setUploadFeedback({
        type: "err",
        text: "Please upload at most 10 images per batch.",
      });
      return;
    }

    const previews: PendingUploadPreview[] = validFiles.map((file, idx) => ({
      id: `${Date.now()}-${idx}-${file.name}`,
      name: file.name,
      previewUrl: URL.createObjectURL(file),
      sizeBytes: file.size,
    }));

    setPendingPreviews(previews);
    setUploading(true);
    setUploadProgress(5);
    setUploadFeedback(null);

    try {
      const formData = new FormData();
      formData.append("folder", "products");
      for (const file of validFiles) {
        formData.append("files", file);
      }

      const result = await uploadWithProgress(formData, setUploadProgress);

      if (!result.uploaded || result.uploaded.length === 0) {
        setUploadFeedback({
          type: "err",
          text: result.error || "Image upload failed.",
        });
        return;
      }

      const newItems: ProductGalleryItem[] = result.uploaded.map((item) => ({
        url: item.url,
        alt: productName.trim()
          ? `${productName.trim()} — Murugan Agencies`
          : item.alt,
      }));

      const nextGallery = [...galleryItems, ...newItems];
      const nextCoverUrl = coverUrl || nextGallery[0]?.url || "";
      const nextCoverAlt = coverAlt || nextGallery[0]?.alt || "";

      onChange({
        coverUrl: nextCoverUrl,
        coverAlt: nextCoverAlt,
        galleryItems: nextGallery,
      });

      const warningSuffix =
        errors.length > 0 ? ` (${errors.join(" ")})` : "";
      setUploadFeedback({
        type: errors.length > 0 ? "err" : "ok",
        text: `Uploaded ${newItems.length} image(s) to Supabase Storage.${warningSuffix}`,
      });
    } finally {
      for (const p of previews) {
        URL.revokeObjectURL(p.previewUrl);
      }
      setPendingPreviews([]);
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    void processFiles(files);
    e.target.value = "";
  };

  const handleZoneDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!uploading) setDropActive(true);
  };

  const handleZoneDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDropActive(false);
  };

  const handleZoneDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDropActive(false);
    const files = Array.from(e.dataTransfer.files || []);
    void processFiles(files);
  };

  const reorderItems = (fromIndex: number, toIndex: number) => {
    if (
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= galleryItems.length ||
      toIndex >= galleryItems.length
    ) {
      return;
    }
    const next = [...galleryItems];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    onChange({
      coverUrl,
      coverAlt,
      galleryItems: next,
    });
  };

  const handleRemoveImage = (index: number) => {
    const removed = galleryItems[index];
    const nextGallery = galleryItems.filter((_, i) => i !== index);
    let nextCoverUrl = coverUrl;
    let nextCoverAlt = coverAlt;

    if (removed && removed.url === coverUrl) {
      nextCoverUrl = nextGallery[0]?.url || "";
      nextCoverAlt = nextGallery[0]?.alt || "";
    }

    onChange({
      coverUrl: nextCoverUrl,
      coverAlt: nextCoverAlt,
      galleryItems: nextGallery,
    });
  };

  return (
    <div className="space-y-5 rounded-md border border-steel-border bg-graphite-950/60 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-steel-border pb-3">
        <div>
          <h3 className="font-display text-sm font-bold tracking-[0.14em] text-silver-100 uppercase">
            PRODUCT IMAGES &amp; GALLERY
          </h3>
          <p className="mt-1 text-xs text-silver-400">
            Upload JPG, JPEG, PNG, or WebP files (up to 5 MB each). Drag cards
            to reorder gallery photos and pick one Cover Image for catalog cards.
          </p>
        </div>
        <span className="border border-steel-border px-2.5 py-1 font-mono text-[10px] text-silver-300 uppercase">
          {galleryItems.length} Image{galleryItems.length === 1 ? "" : "s"}
        </span>
      </div>

      {/* Drag-and-Drop Upload Dropzone */}
      <div
        onDragOver={handleZoneDragOver}
        onDragLeave={handleZoneDragLeave}
        onDrop={handleZoneDrop}
        className={cn(
          "flex flex-col items-center justify-center gap-3 rounded-sm border-2 border-dashed p-6 text-center transition-colors",
          dropActive
            ? "border-accent bg-accent/10"
            : "border-steel-border-strong bg-graphite-900/50 hover:border-accent/60"
        )}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-steel-border bg-graphite-950 text-accent">
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <UploadCloud className="h-5 w-5" />
          )}
        </div>

        <div className="space-y-1">
          <p className="font-mono text-xs font-semibold text-silver-100 uppercase">
            {uploading
              ? `Uploading Images (${uploadProgress}%)...`
              : "Drag & Drop Product Images Here"}
          </p>
          <p className="text-xs text-silver-400">
            Supports multiple JPG, JPEG, PNG &amp; WebP files • Stored securely in
            Supabase Storage
          </p>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-accent px-4 py-2 font-mono text-xs font-semibold text-graphite-950 uppercase transition-colors hover:bg-accent-hover">
          <ImagePlus className="h-4 w-4" />
          <span>{uploading ? "Uploading..." : "Select Images"}</span>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            disabled={uploading}
            onChange={handleFileInputChange}
            className="sr-only"
          />
        </label>

        {uploading && (
          <div className="mt-2 w-full max-w-md space-y-1.5">
            <div className="h-2 w-full overflow-hidden rounded-full bg-graphite-800">
              <div
                className="h-full bg-accent transition-all duration-200"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="font-mono text-[10px] text-silver-300">
              {uploadProgress}% uploaded
            </p>
          </div>
        )}
      </div>

      {/* Live Local Previews During Upload */}
      {pendingPreviews.length > 0 && (
        <div className="space-y-2">
          <p className="font-mono text-[10px] tracking-[0.14em] text-accent uppercase">
            Uploading Preview ({pendingPreviews.length})
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {pendingPreviews.map((p) => (
              <div
                key={p.id}
                className="overflow-hidden border border-accent/50 bg-graphite-900 p-2"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-graphite-950">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.previewUrl}
                    alt={p.name}
                    className="h-full w-full object-cover opacity-75"
                  />
                </div>
                <p className="mt-1.5 truncate font-mono text-[10px] text-silver-300">
                  {p.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {uploadFeedback && (
        <div
          role="status"
          className={cn(
            "flex items-start gap-2 border-l-2 p-3 text-xs",
            uploadFeedback.type === "ok"
              ? "border-emerald-500 bg-emerald-950/25 text-emerald-200"
              : "border-red-500 bg-red-950/30 text-red-200"
          )}
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{uploadFeedback.text}</span>
        </div>
      )}

      {/* Cover URL & Alt Text Summary */}
      <div className="grid grid-cols-1 gap-4 border-t border-steel-border pt-4 sm:grid-cols-2">
        <div>
          <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
            Cover Image URL
          </label>
          <input
            type="text"
            value={coverUrl}
            onChange={(e) =>
              onChange({
                coverUrl: e.target.value,
                coverAlt,
                galleryItems,
              })
            }
            placeholder="Upload an image or paste cover URL"
            className="mt-1.5 h-10 w-full border border-steel-border bg-graphite-900 px-3 text-xs text-silver-100 placeholder:text-silver-500 focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
            Cover Image Alt Text
          </label>
          <input
            type="text"
            value={coverAlt}
            onChange={(e) =>
              onChange({
                coverUrl,
                coverAlt: e.target.value,
                galleryItems,
              })
            }
            placeholder="Describe this product photo clearly"
            className="mt-1.5 h-10 w-full border border-steel-border bg-graphite-900 px-3 text-xs text-silver-100 placeholder:text-silver-500 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Drag-and-Drop Reorderable Gallery Grid */}
      {galleryItems.length === 0 ? (
        <div className="border border-steel-border bg-graphite-900/40 p-5 text-center text-xs text-silver-400">
          No product images added yet. Upload one or more images above and choose a
          Cover Image.
        </div>
      ) : (
        <div className="space-y-3">
          <p className="font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
            Gallery Order ({galleryItems.length}) — Drag Cards to Reorder
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {galleryItems.map((item, idx) => {
              const isCover = item.url === coverUrl;
              const isDragging = draggedIdx === idx;
              const isDropTarget = dragOverIdx === idx && draggedIdx !== idx;

              return (
                <div
                  key={`${item.url}-${idx}`}
                  draggable
                  onDragStart={(e) => {
                    setDraggedIdx(idx);
                    e.dataTransfer.effectAllowed = "move";
                    e.dataTransfer.setData("text/plain", String(idx));
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = "move";
                    if (dragOverIdx !== idx) setDragOverIdx(idx);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (draggedIdx !== null && draggedIdx !== idx) {
                      reorderItems(draggedIdx, idx);
                    }
                    setDraggedIdx(null);
                    setDragOverIdx(null);
                  }}
                  onDragEnd={() => {
                    setDraggedIdx(null);
                    setDragOverIdx(null);
                  }}
                  className={cn(
                    "space-y-3 border bg-graphite-900/80 p-3 transition-all",
                    isCover ? "border-accent/80" : "border-steel-border",
                    isDragging && "opacity-50",
                    isDropTarget && "ring-2 ring-accent"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div
                      title="Drag to reorder"
                      className="mt-1 cursor-grab text-silver-500 hover:text-silver-200 active:cursor-grabbing"
                    >
                      <GripVertical className="h-4 w-4" />
                    </div>

                    <div className="relative aspect-[16/10] w-28 shrink-0 overflow-hidden bg-graphite-950">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.url}
                        alt={item.alt || productName}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] text-silver-400">
                          #{idx + 1}
                        </span>
                        {isCover ? (
                          <span className="inline-flex items-center gap-1 border border-accent bg-accent/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent uppercase">
                            <Check className="h-3 w-3" />
                            <span>Cover Image</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              onChange({
                                coverUrl: item.url,
                                coverAlt: item.alt || coverAlt,
                                galleryItems,
                              })
                            }
                            className="border border-steel-border px-2 py-0.5 font-mono text-[10px] text-silver-200 uppercase transition-colors hover:border-accent hover:text-accent"
                          >
                            Set as Cover
                          </button>
                        )}
                      </div>

                      <input
                        type="text"
                        value={item.alt}
                        placeholder="Image alt text"
                        onChange={(e) => {
                          const next = [...galleryItems];
                          next[idx] = { ...next[idx], alt: e.target.value };
                          onChange({
                            coverUrl,
                            coverAlt:
                              isCover && !coverAlt ? e.target.value : coverAlt,
                            galleryItems: next,
                          });
                        }}
                        className="h-8 w-full border border-steel-border bg-graphite-950 px-2 text-xs text-silver-100 placeholder:text-silver-500 focus:border-accent focus:outline-none"
                      />

                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <p className="max-w-[160px] truncate font-mono text-[10px] text-silver-500">
                          {item.url}
                        </p>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            aria-label="Move image earlier"
                            disabled={idx === 0}
                            onClick={() => reorderItems(idx, idx - 1)}
                            className="border border-steel-border p-1 text-silver-400 hover:text-silver-100 disabled:opacity-35"
                          >
                            <ArrowUp className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            aria-label="Move image later"
                            disabled={idx === galleryItems.length - 1}
                            onClick={() => reorderItems(idx, idx + 1)}
                            className="border border-steel-border p-1 text-silver-400 hover:text-silver-100 disabled:opacity-35"
                          >
                            <ArrowDown className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            aria-label="Delete image"
                            onClick={() => handleRemoveImage(idx)}
                            className="border border-steel-border p-1 text-silver-400 hover:border-red-500/60 hover:text-red-400"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
