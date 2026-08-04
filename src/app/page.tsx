'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function HomeContent() {
  const searchParams = useSearchParams();
  const urlParam = searchParams.get('url');
  const [urls, setUrls] = useState<string[]>(['']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState<string | null>(null);

  // Bulk download state
  const [extracting, setExtracting] = useState(false);
  const [extractedImages, setExtractedImages] = useState<string[]>([]);
  const [selectedImages, setSelectedImages] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (urlParam) {
      setUrls([urlParam]);
      if (searchParams.get('auto') === 'true') {
        handleExtract([urlParam]);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlParam, searchParams]);

  // Function to download a single image
  const downloadSingleImage = async (imageUrl: string) => {
    const response = await fetch('/api/download', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: imageUrl }),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.error || 'Failed to download image');
    }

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
  };

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    const urlsToDownload = urls.filter(u => u.trim().length > 0);
    if (urlsToDownload.length === 0) return;

    setLoading(true);
    setError('');

    let successCount = 0;
    let failCount = 0;

    for (const singleUrl of urlsToDownload) {
      try {
        await downloadSingleImage(singleUrl);
        successCount++;
        await new Promise(resolve => setTimeout(resolve, 300));
      } catch (err: any) {
        console.error('Failed to download:', singleUrl, err);
        failCount++;
      }
    }

    setLoading(false);
    if (failCount > 0) {
      setError(`Downloaded ${successCount} images. ${failCount} failed.`);
    }
  };

  const handleExtract = async (overrideUrls?: string[]) => {
    const targetUrls = overrideUrls && overrideUrls.length > 0 ? overrideUrls : urls;
    const urlsToExtract = targetUrls.filter(u => u.trim().length > 0);
    if (urlsToExtract.length === 0) return;

    setExtracting(true);
    setError('');
    setExtractedImages([]);
    setSelectedImages(new Set());
    setPreview(null);

    let allImages: string[] = [];
    let hasError = false;

    for (const targetUrl of urlsToExtract) {
      try {
        const response = await fetch('/api/extract', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: targetUrl }),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.images && data.images.length > 0) {
            allImages = [...allImages, ...data.images];
          }
        } else {
          hasError = true;
        }
      } catch (err) {
        hasError = true;
      }
    }
    
    // Deduplicate
    const uniqueImages = Array.from(new Set(allImages));
    
    if (uniqueImages.length > 0) {
      setExtractedImages(uniqueImages);
      if (hasError) {
        setError('Found images, but some URLs failed to scan.');
      }
    } else {
      setError('No images found on the provided pages.');
    }
    
    setExtracting(false);
  };

  const handleDownloadSelected = async () => {
    if (selectedImages.size === 0) return;
    
    setLoading(true);
    setError('');

    let successCount = 0;
    let failCount = 0;

    for (const imgUrl of Array.from(selectedImages)) {
      try {
        await downloadSingleImage(imgUrl);
        successCount++;
        // Slight delay to prevent browser locking up or hitting rate limits too fast
        await new Promise(resolve => setTimeout(resolve, 300));
      } catch (err) {
        console.error('Failed to download:', imgUrl, err);
        failCount++;
      }
    }

    setLoading(false);
    if (failCount > 0) {
      setError(`Downloaded ${successCount} images. ${failCount} failed.`);
    }
  };

  const toggleSelection = (imgUrl: string) => {
    const newSelection = new Set(selectedImages);
    if (newSelection.has(imgUrl)) {
      newSelection.delete(imgUrl);
    } else {
      newSelection.add(imgUrl);
    }
    setSelectedImages(newSelection);
  };

  const handleUrlChange = (index: number, value: string) => {
    const newUrls = [...urls];
    newUrls[index] = value;
    setUrls(newUrls);
    setExtractedImages([]);
    
    const urlsToPreview = newUrls.filter(u => u.trim().length > 0);
    if (urlsToPreview.length === 1 && urlsToPreview[0].match(/\.(jpeg|jpg|gif|png|webp|svg)/i)) {
      setPreview(urlsToPreview[0]);
    } else {
      setPreview(null);
    }
  };

  const addUrlField = () => {
    setUrls([...urls, '']);
  };

  const removeUrlField = (index: number) => {
    if (urls.length > 1) {
      const newUrls = [...urls];
      newUrls.splice(index, 1);
      setUrls(newUrls);
      
      const urlsToPreview = newUrls.filter(u => u.trim().length > 0);
      if (urlsToPreview.length === 1 && urlsToPreview[0].match(/\.(jpeg|jpg|gif|png|webp|svg)/i)) {
        setPreview(urlsToPreview[0]);
      } else {
        setPreview(null);
      }
    }
  };

  const hasValidUrl = urls.some(u => u.trim().length > 0);

  return (
    <main className="main-container">
      <div className="bg-glow"></div>
      
      <div className="animate-slide-up" style={{ textAlign: 'center', marginBottom: '3rem', zIndex: 1, marginTop: '5vh', padding: '0 1rem' }}>
        <h1>
          Image <span className="text-gradient">Downloader</span>
        </h1>
        <p style={{ maxWidth: '600px', margin: '0 auto' }}>
          Paste any image or webpage URLs below to download directly to your device.
        </p>
      </div>

      <div className="glass-panel animate-slide-up delay-1" style={{ width: '100%', maxWidth: '700px', zIndex: 1 }}>
        <form onSubmit={handleDownload} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {urls.map((url, index) => (
              <div key={index} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <input
                  type="url"
                  placeholder="https://example.com/image.jpg or webpage"
                  value={url}
                  onChange={(e) => handleUrlChange(index, e.target.value)}
                  className="input-premium"
                  style={{ flex: 1 }}
                  required={urls.length === 1}
                />
                {urls.length > 1 && (
                  <button 
                    type="button" 
                    onClick={() => removeUrlField(index)}
                    style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', padding: '0.5rem' }}
                    title="Remove URL"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                )}
              </div>
            ))}
            
            <button 
              type="button" 
              onClick={addUrlField}
              style={{ 
                background: 'transparent', 
                border: '1px dashed rgba(255,255,255,0.2)', 
                color: 'rgba(255,255,255,0.7)', 
                padding: '0.75rem', 
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'all 0.2s',
                marginTop: '0.5rem'
              }}
              onMouseOver={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'}
              onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              Add another URL
            </button>
          </div>
          
          <div className="btn-group">
            <button 
              type="submit" 
              className="btn btn-primary btn-layout"
              disabled={loading || extracting || !hasValidUrl}
            >
              {loading ? 'Downloading...' : 'Download URL directly'}
            </button>
            <button 
              type="button" 
              onClick={() => handleExtract()}
              className="btn btn-secondary btn-layout"
              disabled={loading || extracting || !hasValidUrl}
            >
              {extracting ? 'Scanning...' : 'Scan Webpage for Images'}
            </button>
          </div>
        </form>

        {error && (
          <div className="animate-slide-up" style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(244, 63, 94, 0.1)', color: 'var(--accent)', borderRadius: '12px', border: '1px solid rgba(244, 63, 94, 0.2)', textAlign: 'center' }}>
            {error}
          </div>
        )}

        {preview && !error && extractedImages.length === 0 && (
          <div className="animate-slide-up delay-2" style={{ marginTop: '2rem' }}>
            <img 
              src={preview} 
              alt="Preview" 
              className="image-preview"
              onError={() => setPreview(null)}
            />
          </div>
        )}
      </div>

      {extractedImages.length > 0 && (
        <div className="glass-panel animate-slide-up delay-2" style={{ width: '100%', maxWidth: '1000px', zIndex: 1, marginTop: '2rem' }}>
          <div className="results-header">
            <h3 style={{ margin: 0 }}>Found {extractedImages.length} Images</h3>
            <div className="btn-group-small">
              <button 
                className="btn btn-secondary btn-small" 
                onClick={() => setSelectedImages(new Set(extractedImages))}
              >
                Select All
              </button>
              <button 
                className="btn btn-secondary btn-small" 
                onClick={() => setSelectedImages(new Set())}
              >
                Clear
              </button>
              <button 
                className="btn btn-primary btn-small"
                disabled={selectedImages.size === 0 || loading}
                onClick={handleDownloadSelected}
              >
                {loading ? 'Downloading...' : `Download Selected (${selectedImages.size})`}
              </button>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
            {extractedImages.map((imgUrl, i) => {
              const isSelected = selectedImages.has(imgUrl);
              return (
                <div 
                  key={i} 
                  onClick={() => toggleSelection(imgUrl)}
                  style={{ 
                    position: 'relative', 
                    aspectRatio: '1', 
                    borderRadius: '8px', 
                    overflow: 'hidden', 
                    cursor: 'pointer',
                    border: isSelected ? '3px solid var(--accent)' : '3px solid transparent',
                    background: 'rgba(0,0,0,0.2)'
                  }}
                >
                  <img 
                    src={imgUrl} 
                    alt={`Extracted ${i}`} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="%23333"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="sans-serif">Error</text></svg>';
                    }}
                  />
                  {isSelected && (
                    <div style={{ position: 'absolute', top: '8px', right: '8px', background: 'var(--accent)', color: 'white', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                      ✓
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <footer style={{ marginTop: '4rem', paddingBottom: '2rem', textAlign: 'center', opacity: 0.7, fontSize: '0.9rem', display: 'flex', gap: '1.5rem', justifyContent: 'center', width: '100%' }}>
        <a href="/privacy" style={{ color: 'inherit', textDecoration: 'underline' }}>Privacy Policy</a>
        <a href="/terms" style={{ color: 'inherit', textDecoration: 'underline' }}>Terms of Service</a>
        <a href="mailto:support@subhan.tech" style={{ color: 'inherit', textDecoration: 'underline' }}>Contact Support</a>
      </footer>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="main-container" style={{ justifyContent: 'center' }}>Loading...</div>}>
      <HomeContent />
    </Suspense>
  );
}
