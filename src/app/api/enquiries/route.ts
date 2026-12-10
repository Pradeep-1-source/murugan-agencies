import { NextRequest, NextResponse } from "next/server";
import { submitPublicEnquiryToSupabase } from "@/lib/data-store";
import { validateEnquiryPayload } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const parsed = validateEnquiryPayload(body);
    if ("error" in parsed) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const result = await submitPublicEnquiryToSupabase(parsed.data);

    if ("notConfigured" in result) {
      return NextResponse.json(
        {
          code: "SUPABASE_NOT_CONFIGURED",
          error:
            "Enquiry storage is not connected yet. Use the direct email or phone details shown.",
        },
        { status: 503 }
      );
    }

    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json(
      { ok: true, id: result.id },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to submit enquiry." },
      { status: 500 }
    );
  }
}
