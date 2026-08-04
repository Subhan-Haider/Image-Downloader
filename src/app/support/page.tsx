import Link from 'next/link';

export default function SupportPage() {
  return (
    <main className="main-container" style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <h1 style={{ marginBottom: '2rem' }}>Support</h1>
      <p style={{ marginBottom: '2rem' }}>
        Have questions or need help? Fill out the form below and our support team will get back to you.
      </p>

      <form 
        action="https://server.lootops.me/api/forms/submit/d76de691-0059-4f47-ac3d-602f82d0aa35" 
        method="POST"
        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', maxWidth: '500px', textAlign: 'left' }}
      >
        <div>
          <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', opacity: 0.8 }}>Your Name</label>
          <input 
            type="text" 
            id="name"
            name="name" 
            placeholder="John Doe" 
            required 
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.2)', color: 'inherit' }}
          />
        </div>
        
        <div>
          <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', opacity: 0.8 }}>Your Email</label>
          <input 
            type="email" 
            id="email"
            name="email" 
            placeholder="john@example.com" 
            required 
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.2)', color: 'inherit' }}
          />
        </div>
        
        <div>
          <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', opacity: 0.8 }}>Your Message</label>
          <textarea 
            id="message"
            name="message" 
            placeholder="How can we help you?"
            rows={5}
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.2)', color: 'inherit', resize: 'vertical' }}
          ></textarea>
        </div>
        
        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
          Submit
        </button>
      </form>

      <div style={{ marginTop: '4rem' }}>
        <Link href="/" className="btn btn-secondary">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
