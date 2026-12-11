import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const ADMIN_ACCESS_COOKIE = "ma_admin_access";
export const ADMIN_REFRESH_COOKIE = "ma_admin_refresh";

export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || "";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";
  const allowedEmails = (process.env.ADMIN_ALLOWED_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  return {
    url,
    anonKey,
    serviceRoleKey,
    allowedEmails,
    isConfigured: Boolean(url && anonKey),
  };
}

export function createSupabasePublicClient(): SupabaseClient | null {
  const { url, anonKey, isConfigured } = getSupabaseEnv();
  if (!isConfigured) return null;

  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export function createSupabaseAuthenticatedClient(
  accessToken: string
): SupabaseClient | null {
  const { url, anonKey, isConfigured } = getSupabaseEnv();
  if (!isConfigured || !accessToken) return null;

  return createClient(url, anonKey, {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export function createSupabaseServiceRoleClient(): SupabaseClient | null {
  const { url, serviceRoleKey } = getSupabaseEnv();
  if (!url || !serviceRoleKey) return null;

  return createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export async function verifyAdminAuthorization(
  user: User,
  accessToken: string
): Promise<boolean> {
  const { allowedEmails } = getSupabaseEnv();
  const normalizedEmail = (user.email || "").toLowerCase();

  // Check database admin_users table using the user's verified token (RLS: auth.uid() = id)
  const userClient = createSupabaseAuthenticatedClient(accessToken);
  if (userClient) {
    const { data, error } = await userClient
      .from("admin_users")
      .select("id, role")
      .eq("id", user.id)
      .eq("role", "admin")
      .maybeSingle();

    if (!error && data?.id === user.id) {
      return true;
    }
  }

  // Also check explicit service-side allowlist if configured
  if (normalizedEmail && allowedEmails.includes(normalizedEmail)) {
    return true;
  }

  // Fallback check via app_metadata role when explicitly provisioned by Supabase admin API
  if (user.app_metadata?.role === "admin") {
    return true;
  }

  return false;
}

export type AuthenticatedAdminSession = {
  user: User;
  accessToken: string;
  dbClient: SupabaseClient;
};

/**
 * Verifies admin HttpOnly session cookies strictly server-side via Supabase Auth.
 */
export async function getAuthenticatedAdmin(): Promise<AuthenticatedAdminSession | null> {
  const { isConfigured } = getSupabaseEnv();
  if (!isConfigured) return null;

  const publicClient = createSupabasePublicClient();
  if (!publicClient) return null;

  const cookieStore = await cookies();
  let accessToken = cookieStore.get(ADMIN_ACCESS_COOKIE)?.value || "";
  const refreshToken = cookieStore.get(ADMIN_REFRESH_COOKIE)?.value || "";

  let user: User | null = null;

  if (accessToken) {
    const { data, error } = await publicClient.auth.getUser(accessToken);
    if (!error && data.user) {
      user = data.user;
    }
  }

  if (!user && refreshToken) {
    const { data, error } = await publicClient.auth.refreshSession({
      refresh_token: refreshToken,
    });
    if (!error && data.session?.user && data.session?.access_token) {
      user = data.session.user;
      accessToken = data.session.access_token;
    }
  }

  if (!user || !accessToken) {
    return null;
  }

  const isAuthorized = await verifyAdminAuthorization(user, accessToken);
  if (!isAuthorized) {
    return null;
  }

  // Prefer service role client ONLY after admin verification succeeds, or authenticated RLS client.
  const serviceClient = createSupabaseServiceRoleClient();
  const rlsClient = createSupabaseAuthenticatedClient(accessToken);
  const dbClient = serviceClient || rlsClient;

  if (!dbClient) {
    return null;
  }

  return { user, accessToken, dbClient };
}

export async function requireAdminApi(): Promise<
  | { session: AuthenticatedAdminSession; errorResponse: null }
  | { session: null; errorResponse: NextResponse }
> {
  const { isConfigured } = getSupabaseEnv();
  if (!isConfigured) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { error: "Supabase Auth is not configured in environment variables." },
        { status: 503 }
      ),
    };
  }

  const session = await getAuthenticatedAdmin();
  if (!session) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { error: "Unauthorized. Admin authentication required." },
        { status: 401 }
      ),
    };
  }

  return { session, errorResponse: null };
}

export function setAdminSessionCookies(
  response: NextResponse,
  accessToken: string,
  refreshToken: string,
  expiresInSeconds = 3600
) {
  const isProd = process.env.NODE_ENV === "production";

  response.cookies.set(ADMIN_ACCESS_COOKIE, accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
    path: "/",
    maxAge: expiresInSeconds,
  });

  if (refreshToken) {
    response.cookies.set(ADMIN_REFRESH_COOKIE, refreshToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: isProd,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
  }
}

export function clearAdminSessionCookies(response: NextResponse) {
  response.cookies.delete(ADMIN_ACCESS_COOKIE);
  response.cookies.delete(ADMIN_REFRESH_COOKIE);
}

/**
 * Verifies live Supabase Auth & PostgreSQL connectivity server-side before removing the disconnected warning.
 */
export async function verifySupabaseConnection(): Promise<boolean> {
  const { url, anonKey, isConfigured } = getSupabaseEnv();
  if (!isConfigured) return false;

  try {
    const health = await fetch(`${url.replace(/\/+$/, "")}/auth/v1/health`, {
      headers: { apikey: anonKey },
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!health.ok) return false;

    const publicClient = createSupabasePublicClient();
    if (!publicClient) return false;
    const { error } = await publicClient
      .from("company_settings")
      .select("id", { head: true, count: "exact" });

    return !error;
  } catch {
    return false;
  }
}
