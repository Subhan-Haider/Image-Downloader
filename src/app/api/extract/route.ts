import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url } = body;

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    try {
      new URL(url);
    } catch {
      return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 });
    }

    // Fetch the target URL
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      },
    });

    if (!response.ok) {
      return NextResponse.json({ error: `Failed to fetch URL: ${response.statusText}` }, { status: response.status });
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) {
      return NextResponse.json({ error: 'The provided URL does not point to a webpage.' }, { status: 400 });
    }

    const html = await response.text();
    const cheerio = require('cheerio');
    const $ = cheerio.load(html);
    
    const imageUrls = new Set<string>();

    // Helper to ensure URL is absolute
    const addUrl = (src: string | undefined) => {
      if (!src) return;
      try {
        const absoluteUrl = new URL(src, url).toString();
        // Basic filtering to avoid tiny tracking pixels or non-images if needed,
        // but for now, add all found.
        imageUrls.add(absoluteUrl);
      } catch (e) {
        // Ignore invalid URLs
      }
    };

    // Extract og:image and twitter:image
    addUrl($('meta[property="og:image"]').attr('content'));
    addUrl($('meta[name="twitter:image"]').attr('content'));

    // Extract all img tags
    $('img').each((_: any, el: any) => {
      addUrl($(el).attr('src'));
      addUrl($(el).attr('data-src')); // Lazy loaded images
    });

    const results = Array.from(imageUrls);

    return NextResponse.json({ images: results });

  } catch (error: any) {
    console.error('Extract API error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
