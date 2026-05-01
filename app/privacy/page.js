export const metadata = { title: 'Privacy Policy — SpotMe' };

export default function Privacy() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '48px 24px', lineHeight: 1.6 }}>
      <h1 style={{ color: '#FF6500' }}>Privacy Policy</h1>
      <p style={{ color: '#757575' }}>Last updated: 1 May 2026</p>

      <h2>Who we are</h2>
      <p>SpotMe is a mobile application owned and operated in Australia. This policy explains what we collect, why, and how we handle it under the Australian Privacy Act 1988 (Cth).</p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Account information:</strong> phone number, display name, age, photos, bio.</li>
        <li><strong>Training profile:</strong> training style, experience level, goals, schedule, personal records, home gym.</li>
        <li><strong>Training status (optional):</strong> "natural" or "enhanced" — only stored after explicit in-app consent and never verified or shared with third parties.</li>
        <li><strong>Location:</strong> approximate location for distance-based matching, only while you use the app.</li>
        <li><strong>Activity:</strong> swipes, matches, messages, gym check-ins.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To match you with compatible training partners.</li>
        <li>To compute training streaks and gym session metrics.</li>
        <li>To moderate the platform — reports may be reviewed by our trust & safety team.</li>
      </ul>

      <h2>Sharing</h2>
      <p>We do not sell your personal information. Other users see only the profile fields you have chosen to make visible. Reports remain confidential to SpotMe staff.</p>

      <h2>Your rights</h2>
      <p>You can edit, hide ("pause"), or permanently delete your profile at any time from <em>Profile → Privacy & Safety → Delete my account</em>. Deletion takes effect within 30 days and is irreversible after that window.</p>

      <h2>Contact</h2>
      <p>Privacy enquiries: <a href="mailto:privacy@spotmeapp.com.au">privacy@spotmeapp.com.au</a>.</p>

      <p style={{ marginTop: 48 }}><a href="/">← Back home</a></p>
    </main>
  );
}
