export const metadata = {
  title: 'SpotMe',
  description: 'Find your gym training partner.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style={{
        margin: 0,
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        background: '#F5F5F5',
        color: '#1A1A2E',
      }}>
        {children}
      </body>
    </html>
  );
}
