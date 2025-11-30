// lib/supabaseClient.js
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.warn(
    "Supabase env vars are missing. Make sure SUPABASE_URL and SUPABASE_ANON_KEY are set in Replit secrets.",
  );
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
