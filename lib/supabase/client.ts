import { createBrowserClient } from "@supabase/ssr";

// Browser client — anon key only, safe to expose. RLS plus the server-side
// approved-email check are what actually gate access, not this client.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
