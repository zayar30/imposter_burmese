import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL?.trim();
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const supabase = url && anonKey
  ? createClient(url, anonKey, { realtime: { params: { eventsPerSecond: 20 } } })
  : null;

export function requireSupabase() {
  if (!supabase) {
    throw new Error("Online rooms are not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.");
  }
  return supabase;
}
