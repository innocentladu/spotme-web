export default function Home() {
  return (
    <main style={{ maxWidth: 640, margin: '0 auto', padding: '64px 24px' }}>
      <h1 style={{ color: '#FF6500', margin: 0, fontSize: 48 }}>SpotMe</h1>
      <p style={{ fontSize: 18, lineHeight: 1.6 }}>
        Find your gym training partner. SpotMe is a mobile app — install it on
        iOS or Android.
      </p>
      <p style={{ display: 'flex', gap: 16, marginTop: 32 }}>
        <a href="/privacy">Privacy policy</a>
        <a href="/terms">Terms of service</a>
      </p>
    </main>
  );
}
