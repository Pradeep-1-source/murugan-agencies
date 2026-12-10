import { NextResponse } from "next/server";
import { getAdminEnquiriesList } from "@/lib/data-store";
import { requireAdminApi } from "@/lib/supabase/server";

export async function GET() {
  const { session, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const enquiries = await getAdminEnquiriesList(session.dbClient);
    return NextResponse.json({ enquiries });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load enquiries." },
      { status: 500 }
    );
  }
}
