import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { url } = await req.json();

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'Valid URL is required' }, { status: 400 });
    }

    // Fetch the image
    const imageResponse = await fetch(url);
    
    if (!imageResponse.ok) {
      return NextResponse.json(
        { error: `Failed to fetch image: ${imageResponse.statusText}` }, 
        { status: imageResponse.status }
      );
    }

    const contentType = imageResponse.headers.get('content-type') || '';
    
    let targetImageUrl = url;
    let finalImageResponse = imageResponse;
    let finalContentType = contentType;

    if (contentType.includes('text/html')) {
      // The user provided a webpage link instead of a direct image link.
      // Let's try to extract the main image (og:image) from the HTML.
      const html = await imageResponse.text();
      
      // Dynamic import to avoid issues in edge environments if needed, but standard import is fine
      const cheerio = require('cheerio');
      const $ = cheerio.load(html);
      
      const ogImage = $('meta[property="og:image"]').attr('content');
      const twitterImage = $('meta[name="twitter:image"]').attr('content');
      const extractedImage = ogImage || twitterImage;
      
      if (!extractedImage) {
        return NextResponse.json({ error: 'The URL points to a webpage, and no main image (og:image) could be found on the page.' }, { status: 400 });
      }
      
      // Ensure the extracted URL is absolute
      targetImageUrl = new URL(extractedImage, url).toString();
      
      // Fetch the actual image
      finalImageResponse = await fetch(targetImageUrl);
      if (!finalImageResponse.ok) {
        return NextResponse.json({ error: `Failed to fetch extracted image: ${finalImageResponse.statusText}` }, { status: finalImageResponse.status });
      }
      
      finalContentType = finalImageResponse.headers.get('content-type') || '';
    }

    if (!finalContentType.startsWith('image/') && !finalContentType.includes('octet-stream')) {
      return NextResponse.json({ error: `URL does not point to a valid image (received: ${finalContentType})` }, { status: 400 });
    }

    // Determine filename from URL or Content-Disposition
    let filename = 'downloaded-image';
    const disposition = finalImageResponse.headers.get('content-disposition');
    
    if (disposition && disposition.includes('filename=')) {
      const match = disposition.match(/filename="?([^"]+)"?/);
      if (match) {
        filename = match[1];
      }
    } else {
      // Try to extract from URL
      try {
        const urlObj = new URL(targetImageUrl);
        const path = urlObj.pathname;
        const lastSegment = path.substring(path.lastIndexOf('/') + 1);
        if (lastSegment && lastSegment.includes('.')) {
          filename = lastSegment;
        } else {
          // Add extension based on content type
          const ext = finalContentType.split('/')[1] || 'jpg';
          filename = `${filename}.${ext}`;
        }
      } catch (e) {
        filename = `${filename}.jpg`;
      }
    }

    const arrayBuffer = await finalImageResponse.arrayBuffer();
    
    return new NextResponse(arrayBuffer, {
      status: 200,
      headers: {
        'Content-Type': finalContentType,
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-cache',
      },
    });

  } catch (error: any) {
    console.error('Download API error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
