import { createClient } from '@supabase/supabase-js';

// Server-only client. Uses the service-role key so anonymous visitors (the
// trusted contact opening a /safe/{token} link) can read a single row by
// share_token. Never expose this key to the browser.
export const supabaseAdmin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } },
);
