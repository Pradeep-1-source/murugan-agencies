import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase client configuration scaffold.
 * Intentionally disconnected during Step 02 initialization.
 * Environment variables will be wired in the database integration step.
 */
export function getSupabaseConfigStatus(): {
  configured: boolean;
} {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return {
    configured: Boolean(url && anonKey),
  };
}

export function createSupabaseBrowserClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  return createClient(url, anonKey);
}
