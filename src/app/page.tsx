'use client';

import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState<string | null>(null);

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to download image');
      }

      // Get the filename from the Content-Disposition header if available
      const disposition = response.headers.get('Content-Disposition');
      let filename = 'downloaded-image.jpg';
      if (disposition && disposition.indexOf('filename=') !== -1) {
        const filenameMatch = disposition.match(/filename="?([^"]+)"?/);
        if (filenameMatch && filenameMatch.length === 2) {
          filename = filenameMatch[1];
        }
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(downloadUrl);
      
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newUrl = e.target.value;
    setUrl(newUrl);
    
    // Basic validation to show preview
    if (newUrl.match(/\.(jpeg|jpg|gif|png|webp|svg)/i) || newUrl.startsWith('https://')) {
      setPreview(newUrl);
    } else {
      setPreview(null);
    }
  };

  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '2rem', position: 'relative' }}>
      <div className="bg-glow"></div>
      
      <div className="animate-slide-up" style={{ textAlign: 'center', marginBottom: '3rem', zIndex: 1 }}>
        <h1>
          Image <span className="text-gradient">Downloader</span>
        </h1>
        <p style={{ maxWidth: '600px', margin: '0 auto' }}>
          Paste any image URL below to download it directly to your device. Fast, secure, and beautiful.
        </p>
      </div>

      <div className="glass-panel animate-slide-up delay-1" style={{ width: '100%', maxWidth: '700px', zIndex: 1 }}>
        <form onSubmit={handleDownload} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <input
              type="url"
              placeholder="https://example.com/image.jpg"
              value={url}
              onChange={handleUrlChange}
              className="input-premium"
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading || !url.trim()}
          >
            {loading ? (
              <>
                <svg className="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="2" x2="12" y2="6"></line>
                  <line x1="12" y1="18" x2="12" y2="22"></line>
                  <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
                  <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
                  <line x1="2" y1="12" x2="6" y2="12"></line>
                  <line x1="18" y1="12" x2="22" y2="12"></line>
                  <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
                  <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
                </svg>
                Downloading...
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Download Image
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="animate-slide-up" style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(244, 63, 94, 0.1)', color: 'var(--accent)', borderRadius: '12px', border: '1px solid rgba(244, 63, 94, 0.2)', textAlign: 'center' }}>
            {error}
          </div>
        )}

        {preview && !error && (
          <div className="animate-slide-up delay-2">
            <img 
              src={preview} 
              alt="Preview" 
              className="image-preview"
              onError={() => setPreview(null)}
            />
          </div>
        )}
      </div>
    </main>
  );
}
