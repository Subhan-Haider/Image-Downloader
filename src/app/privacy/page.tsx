import Link from 'next/link';

export default function PrivacyPolicy() {
  return (
    <main className="main-container" style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto', display: 'block' }}>
      <h1 style={{ marginBottom: '2rem' }}>Privacy Policy</h1>
      <p style={{ marginBottom: '1rem' }}>Last updated: {new Date().toLocaleDateString()}</p>
      
      <h2 style={{ marginTop: '2rem', marginBottom: '1rem' }}>1. Information We Collect</h2>
      <p style={{ marginBottom: '1rem' }}>
        We only process the URLs you provide to extract and download images. We do not store these URLs or the downloaded images on our servers.
      </p>

      <h2 style={{ marginTop: '2rem', marginBottom: '1rem' }}>2. How We Use Your Information</h2>
      <p style={{ marginBottom: '1rem' }}>
        The information is used strictly to provide the image downloading service requested by you.
      </p>

      <h2 style={{ marginTop: '2rem', marginBottom: '1rem' }}>3. Third-Party Services</h2>
      <p style={{ marginBottom: '1rem' }}>
        Our service may interact with third-party websites to fetch images. We are not responsible for the privacy practices of these external sites.
      </p>

      <h2 style={{ marginTop: '2rem', marginBottom: '1rem' }}>4. Contact Us</h2>
      <p style={{ marginBottom: '1rem' }}>
        If you have any questions about this Privacy Policy, please contact us at <a href="mailto:support@subhan.tech" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>support@subhan.tech</a>.
      </p>

      <div style={{ marginTop: '4rem' }}>
        <Link href="/" className="btn btn-secondary">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
