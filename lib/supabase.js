import { createClient } from "@supabase/supabase-js";

// Values come from Supabase dashboard > Project Settings > API (project URL and publishable key).
// Next.js only exposes variables that start with NEXT_PUBLIC_ to the browser.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(url && key);

// Supabase is only used in the browser here (pages are rendered statically)
export const supabase =
  typeof window !== "undefined" && supabaseConfigured
    ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true } })
    : null;

if (typeof window !== "undefined" && !supabaseConfigured) {
  console.error(
    "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (see .env.example)."
  );
}
