import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getAdminCompanySettingsDirect } from "@/lib/data-store";
import { requireAdminApi } from "@/lib/supabase/server";
import { validateCompanySettingsPayload } from "@/lib/validation";

export async function GET() {
  const { session, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const companySettings = await getAdminCompanySettingsDirect(
      session.dbClient
    );
    return NextResponse.json({ companySettings });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed to load company settings.",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const { session, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const parsed = validateCompanySettingsPayload(body);
    if ("error" in parsed) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const { data, error } = await session.dbClient
      .from("company_settings")
      .upsert(parsed.data, { onConflict: "id" })
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Failed to update company settings." },
        { status: 400 }
      );
    }

    revalidateTag("company", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath("/services");

    return NextResponse.json({ companySettings: data });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed to update company settings.",
      },
      { status: 500 }
    );
  }
}
