// Server route: marks a safety_share as checked-in-safe.
// Token is single-purpose (random 16-byte hex from gen_random_bytes), so
// possession of the URL is sufficient authorisation — no auth required.

import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../lib/supabase';

export async function POST(req) {
  let token;
  try {
    ({ token } = await req.json());
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
  if (!token || typeof token !== 'string') {
    return NextResponse.json({ error: 'Missing token' }, { status: 400 });
  }

  const { data: existing, error: readErr } = await supabaseAdmin
    .from('safety_shares')
    .select('id, expires_at, checked_in_safe_at')
    .eq('share_token', token)
    .maybeSingle();

  if (readErr)         return NextResponse.json({ error: readErr.message }, { status: 500 });
  if (!existing)       return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (new Date(existing.expires_at) < new Date()) {
    return NextResponse.json({ error: 'Link expired' }, { status: 410 });
  }
  if (existing.checked_in_safe_at) {
    return NextResponse.json({ ok: true, alreadyMarked: true });
  }

  const { error: updErr } = await supabaseAdmin
    .from('safety_shares')
    .update({ checked_in_safe_at: new Date().toISOString() })
    .eq('id', existing.id);
  if (updErr) return NextResponse.json({ error: updErr.message }, { status: 500 });

  return NextResponse.json({ ok: true });
}
