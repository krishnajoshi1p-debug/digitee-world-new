import { createClient, SupabaseClient } from "@supabase/supabase-js";

export function getSupabaseServerClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceOrAnonKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !serviceOrAnonKey) {
    return null;
  }

  return createClient(url, serviceOrAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
