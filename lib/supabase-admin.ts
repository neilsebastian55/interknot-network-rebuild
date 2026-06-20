import { createClient } from '@supabase/supabase-js'

// Server-side only client — uses the SECRET key, which bypasses RLS.
// Never import this file from a 'use client' component or anything
// that ships to the browser.
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)