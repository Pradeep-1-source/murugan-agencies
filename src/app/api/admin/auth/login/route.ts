import { NextRequest, NextResponse } from "next/server";
import {
  createSupabasePublicClient,
  getSupabaseEnv,
  setAdminSessionCookies,
  verifyAdminAuthorization,
} from "@/lib/supabase/server";
import { cleanText } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const { isConfigured } = getSupabaseEnv();
    if (!isConfigured) {
      return NextResponse.json(
        {
          error:
            "Supabase Authentication is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
        },
        { status: 503 }
      );
    }

    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;
    if (!body) {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const email = cleanText(body.email, 160).toLowerCase();
    const password = typeof body.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const client = createSupabasePublicClient();
    if (!client) {
      return NextResponse.json(
        { error: "Unable to initialize Supabase authentication client." },
        { status: 503 }
      );
    }

    const { data, error } = await client.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.session || !data.user) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const isAuthorized = await verifyAdminAuthorization(
      data.user,
      data.session.access_token
    );

    if (!isAuthorized) {
      return NextResponse.json(
        { error: "This account does not have administrator permissions." },
        { status: 403 }
      );
    }

    const response = NextResponse.json({
      ok: true,
      user: {
        id: data.user.id,
        email: data.user.email,
      },
    });

    setAdminSessionCookies(
      response,
      data.session.access_token,
      data.session.refresh_token || "",
      data.session.expires_in || 3600
    );

    return response;
  } catch {
    return NextResponse.json(
      { error: "Authentication service failed." },
      { status: 500 }
    );
  }
}
