import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Only create client if env vars are set (for gradual migration)
export const supabase =
  supabaseUrl && supabaseKey && supabaseUrl !== "https://placeholder.supabase.co"
    ? createClient(supabaseUrl, supabaseKey)
    : null;
