import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/server";
import { cleanText, validateEnquiryStatusValue } from "@/lib/validation";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { session, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await context.params;
    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const updateFields: Record<string, unknown> = {};
    if (body.status !== undefined) {
      if (!validateEnquiryStatusValue(body.status)) {
        return NextResponse.json(
          { error: "Status must be new, contacted, or completed." },
          { status: 400 }
        );
      }
      updateFields.status = body.status;
    }

    if (body.admin_notes !== undefined) {
      updateFields.admin_notes = cleanText(body.admin_notes, 2000);
    }

    if (Object.keys(updateFields).length === 0) {
      return NextResponse.json(
        { error: "No valid enquiry update fields provided." },
        { status: 400 }
      );
    }

    const { data, error } = await session.dbClient
      .from("enquiries")
      .update(updateFields)
      .eq("id", id)
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Enquiry update failed." },
        { status: 400 }
      );
    }

    return NextResponse.json({ enquiry: data });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Enquiry update failed." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const { session, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await context.params;
    const { data, error } = await session.dbClient
      .from("enquiries")
      .delete()
      .eq("id", id)
      .select("id")
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    if (!data) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, id: data.id });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Enquiry delete failed." },
      { status: 500 }
    );
  }
}
