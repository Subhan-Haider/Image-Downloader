import Link from 'next/link';

export default function TermsOfService() {
  return (
    <main className="main-container" style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto', display: 'block' }}>
      <h1 style={{ marginBottom: '2rem' }}>Terms of Service</h1>
      <p style={{ marginBottom: '1rem' }}>Last updated: {new Date().toLocaleDateString()}</p>
      
      <h2 style={{ marginTop: '2rem', marginBottom: '1rem' }}>1. Acceptance of Terms</h2>
      <p style={{ marginBottom: '1rem' }}>
        By using the Image Downloader service, you agree to these Terms of Service.
      </p>

      <h2 style={{ marginTop: '2rem', marginBottom: '1rem' }}>2. Acceptable Use</h2>
      <p style={{ marginBottom: '1rem' }}>
        You agree to only download images for which you have the right or permission to download and use. You are solely responsible for copyright compliance.
      </p>

      <h2 style={{ marginTop: '2rem', marginBottom: '1rem' }}>3. Disclaimer of Warranties</h2>
      <p style={{ marginBottom: '1rem' }}>
        The service is provided "as is" without any warranty of any kind. We do not guarantee that the service will always be available or error-free.
      </p>

      <div style={{ marginTop: '4rem' }}>
        <Link href="/" className="btn btn-secondary">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
