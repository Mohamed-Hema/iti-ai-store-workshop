import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Pure check, safe to call while rendering (does not create a client).
export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
}

let client: SupabaseClient | null = null;

// Returns a Supabase client, or null when the env vars are missing or invalid.
// Call it inside event handlers or server data functions, not during render.
export function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  if (client) return client;
  try {
    client = createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
      global: {
        // Fail fast if the network is down so the demo fallback kicks in.
        fetch: (input, init) =>
          fetch(input, { ...init, signal: init?.signal ?? AbortSignal.timeout(8000) }),
      },
    });
  } catch {
    return null; // e.g. the URL is still the placeholder from .env.example
  }
  return client;
}
