'use client';

import { useState } from 'react';

export default function MarkSafeButton({ token }) {
  const [submitting, setSubmitting] = useState(false);
  const [done,       setDone]       = useState(false);
  const [error,      setError]      = useState(null);

  const handleClick = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/safe/mark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error ?? `Failed (${res.status})`);
      }
      setDone(true);
    } catch (e) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <p style={{ color: '#2E7D32', fontWeight: 600, fontSize: 15, marginTop: 24 }}>
        ✅ Thanks — your friend has been marked safe.
      </p>
    );
  }

  return (
    <div style={{ marginTop: 24 }}>
      <button
        onClick={handleClick}
        disabled={submitting}
        style={{
          width: '100%',
          padding: '14px 16px',
          background: '#FF6500',
          color: '#FFF',
          border: 'none',
          borderRadius: 12,
          fontSize: 16,
          fontWeight: 700,
          cursor: submitting ? 'wait' : 'pointer',
          opacity: submitting ? 0.7 : 1,
        }}
      >
        {submitting ? 'Marking…' : 'They told me they\'re safe'}
      </button>
      {error && <p style={{ color: '#D32F2F', fontSize: 14, marginTop: 8 }}>{error}</p>}
    </div>
  );
}
