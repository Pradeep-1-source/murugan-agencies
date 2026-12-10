import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/server";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_IMAGE_UPLOAD_BYTES,
  cleanText,
  sanitizeUploadFilename,
} from "@/lib/validation";

const STORAGE_BUCKET = "product-images";

export async function POST(request: NextRequest) {
  const { session, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const formData = await request.formData();
    const rawFiles = formData.getAll("files");
    const singleFile = formData.get("file");

    const files: File[] = [];
    for (const item of [...rawFiles, singleFile]) {
      if (item instanceof File && item.size > 0) {
        files.push(item);
      }
    }

    if (files.length === 0) {
      return NextResponse.json(
        { error: "No image files were uploaded." },
        { status: 400 }
      );
    }

    if (files.length > 10) {
      return NextResponse.json(
        { error: "Maximum 10 images per upload request." },
        { status: 400 }
      );
    }

    const folderPrefix =
      cleanText(formData.get("folder"), 40).replace(/[^a-z0-9-]/gi, "") ||
      "products";

    const uploaded: {
      url: string;
      path: string;
      alt: string;
      name: string;
      size: number;
    }[] = [];

    for (const file of files) {
      if (
        !ALLOWED_IMAGE_MIME_TYPES.includes(
          file.type as (typeof ALLOWED_IMAGE_MIME_TYPES)[number]
        )
      ) {
        return NextResponse.json(
          {
            error: `Unsupported image type "${file.type || "unknown"}". Allowed: JPG, PNG, WebP, AVIF.`,
          },
          { status: 400 }
        );
      }

      if (file.size > MAX_IMAGE_UPLOAD_BYTES) {
        return NextResponse.json(
          {
            error: `File "${file.name}" exceeds the 5 MB upload limit.`,
          },
          { status: 400 }
        );
      }

      const safeFilename = sanitizeUploadFilename(file.name);
      const storagePath = `${folderPrefix}/${safeFilename}`;
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const { error: uploadError } = await session.dbClient.storage
        .from(STORAGE_BUCKET)
        .upload(storagePath, buffer, {
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) {
        return NextResponse.json(
          { error: `Storage upload failed: ${uploadError.message}` },
          { status: 400 }
        );
      }

      const { data: publicUrlData } = session.dbClient.storage
        .from(STORAGE_BUCKET)
        .getPublicUrl(storagePath);

      const baseAlt = file.name
        .replace(/\.[^.]+$/, "")
        .replace(/[-_]+/g, " ")
        .trim();

      uploaded.push({
        url: publicUrlData.publicUrl,
        path: storagePath,
        alt: baseAlt ? `${baseAlt} — Murugan Agencies` : "Murugan Agencies product image",
        name: safeFilename,
        size: file.size,
      });
    }

    return NextResponse.json({ uploaded }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Image upload failed." },
      { status: 500 }
    );
  }
}
