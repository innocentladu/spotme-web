// ─────────────────────────────────────────────────────────────────────────────
// app/safe/[token]/page.js
// Safety-share landing page. The user's trusted contact opens this URL after
// receiving the share via SMS/email. It shows the planned gym session details
// and lets the contact mark "they checked in safe" if the user lets them know
// in person.
//
// The share_token row enforces TTL via expires_at. We never expose contact
// hashes or PII beyond the snapshot fields the user explicitly chose to share.
// ─────────────────────────────────────────────────────────────────────────────

import { supabaseAdmin } from '../../../lib/supabase';
import MarkSafeButton from './MarkSafeButton';

export const dynamic = 'force-dynamic';

async function getShare(token) {
  const { data, error } = await supabaseAdmin
    .from('safety_shares')
    .select('id, gym_name, session_time, match_display_name, expires_at, checked_in_safe_at')
    .eq('share_token', token)
    .maybeSingle();
  if (error || !data) return null;
  if (new Date(data.expires_at) < new Date()) return { expired: true };
  return data;
}

function formatWhen(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleString('en-AU', {
    weekday: 'long', day: 'numeric', month: 'short',
    hour: 'numeric', minute: '2-digit',
  });
}

export default async function SafetyShare({ params }) {
  const share = await getShare(params.token);

  if (!share) {
    return <Card title="Link not found" body="This safety-share link is invalid or has been revoked." />;
  }
  if (share.expired) {
    return <Card title="Link expired" body="This safety-share link has expired. Ask your friend to resend a new one." />;
  }

  return (
    <main style={{ maxWidth: 560, margin: '0 auto', padding: '48px 24px' }}>
      <h1 style={{ color: '#FF6500', margin: 0, fontSize: 32 }}>SpotMe Safety Share</h1>
      <p style={{ fontSize: 16, color: '#555', lineHeight: 1.5 }}>
        A friend has shared their gym session plan with you. If they don't tell
        you they're safe after, please check in on them.
      </p>

      <section style={card}>
        <Row label="Meeting" value={share.match_display_name} />
        <Row label="Gym"     value={share.gym_name} />
        <Row label="When"    value={formatWhen(share.session_time)} />
        <Row label="Status"  value={
          share.checked_in_safe_at
            ? `✅ Marked safe at ${formatWhen(share.checked_in_safe_at)}`
            : '⏳ Awaiting safety check-in'
        } />
      </section>

      {!share.checked_in_safe_at && (
        <MarkSafeButton token={params.token} shareId={share.id} />
      )}

      <p style={{ fontSize: 13, color: '#999', marginTop: 32, lineHeight: 1.5 }}>
        Link expires {formatWhen(share.expires_at)}. SpotMe never shares your
        contact info with the person being met.
      </p>
    </main>
  );
}

function Card({ title, body }) {
  return (
    <main style={{ maxWidth: 560, margin: '0 auto', padding: '64px 24px' }}>
      <h1 style={{ color: '#1A1A2E', margin: 0, fontSize: 28 }}>{title}</h1>
      <p style={{ fontSize: 16, color: '#555', lineHeight: 1.6 }}>{body}</p>
    </main>
  );
}

function Row({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #EEE' }}>
      <span style={{ color: '#757575', fontSize: 13 }}>{label}</span>
      <span style={{ color: '#1A1A2E', fontWeight: 600, fontSize: 15, textAlign: 'right' }}>{value}</span>
    </div>
  );
}

const card = {
  background: '#FFFFFF',
  borderRadius: 12,
  padding: 16,
  marginTop: 24,
  boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
};
