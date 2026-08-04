# Image Downloader

A modern, sleek web application built with Next.js that allows users to easily download images directly or scan webpages to extract and bulk-download multiple images.

## Features

- **Direct Downloads**: Paste any direct image URL (jpg, png, webp, etc.) to securely download it to your device without CORS issues.
- **Webpage Scanning**: Paste a link to a regular webpage (like a blog or social media post) and the app will automatically scan the HTML to extract all available images.
- **Bulk Image Selection**: View all extracted images in a clean grid, select multiple images at once, and download them with a single click.
- **Premium UI/UX**: A dark-mode glassmorphism interface with smooth animations, ensuring a highly polished user experience.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (React)
- **Styling**: Vanilla CSS with modern flexbox/grid and glassmorphism techniques.
- **HTML Parsing**: `cheerio` for robust backend webpage scraping.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## API Routes

- `POST /api/download`: Proxies an image URL and returns the image buffer with proper headers for downloading.
- `POST /api/extract`: Accepts a webpage URL, fetches the HTML, and uses Cheerio to parse and extract `<img>`, `og:image`, and `twitter:image` tags.

## License

MIT
