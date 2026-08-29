<p align="center">
  <img src="https://raw.githubusercontent.com/Subhan-Haider/Image-Downloader/master/src/app/icon.png" width="128" alt="Image Downloader Icon">
</p>

<h1 align="center">Image Downloader</h1>

<p align="center">
  A modern, fast, and powerful web application for downloading images directly from URLs or extracting and bulk-downloading images from webpages.
</p>

<p align="center">
  <a href="https://image.subhan.tech/">
    <img src="https://img.shields.io/badge/🚀%20Live%20Demo-Image%20Downloader-111827?style=for-the-badge" alt="Live Demo">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React">
  <img src="https://img.shields.io/badge/Cheerio-HTML%20Parser-orange?style=flat-square" alt="Cheerio">
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License">
</p>

---

## 🚀 Live Demo

Try **Image Downloader** directly in your browser:

<p align="center">
  <a href="https://image.subhan.tech/">
    <strong>Open Image Downloader →</strong>
  </a>
</p>

No installation is required to use the online version.

---

## ✨ Features

### 🔗 Direct Image Downloads

Paste a direct image URL and download the image to your device.

Supported formats can include:

* JPG / JPEG
* PNG
* WebP
* GIF
* SVG
* Other browser-supported image formats

The server-side download endpoint can proxy remote images to help handle common browser CORS restrictions.

---

### 🌐 Webpage Image Extraction

Paste a webpage URL and let Image Downloader scan its HTML for available images.

The extractor searches for common image sources, including:

* `<img>` elements
* Open Graph images
* Twitter Card images

Example:

```html
<img src="image.jpg">
```

```html
<meta property="og:image" content="image.jpg">
```

```html
<meta name="twitter:image" content="image.jpg">
```

---

### 📦 Bulk Image Selection

After scanning a webpage, extracted images are displayed in a clean grid.

You can:

* Preview images
* Select individual images
* Select multiple images
* Select or deselect images
* Download selected images
* Quickly manage large collections of images

---

### 🎨 Premium UI/UX

Image Downloader features a modern dark interface designed for a smooth experience.

The interface includes:

* 🌑 Dark-mode design
* ✨ Glassmorphism effects
* 🎞️ Smooth animations
* 📱 Responsive layout
* 🖼️ Image previews
* 📊 Scan progress
* ⚡ Fast interactions
* 🧩 Clean and minimal controls

---

## 🛠️ Tech Stack

| Technology      | Purpose                        |
| --------------- | ------------------------------ |
| **Next.js**     | Full-stack React framework     |
| **React**       | User interface                 |
| **Vanilla CSS** | Styling and responsive layouts |
| **Cheerio**     | Server-side HTML parsing       |
| **Node.js**     | Backend runtime                |

---

## 📡 API

Image Downloader provides backend API routes for downloading images and extracting images from webpages.

### `POST /api/download`

Proxies an image URL through the server and returns the image for downloading.

#### Purpose

* Fetch remote images
* Help handle common browser CORS restrictions
* Return the image with download headers
* Support remote image URLs

---

### `POST /api/extract`

Fetches a webpage and extracts available image URLs.

#### Process

1. Receive a webpage URL.
2. Fetch the webpage HTML.
3. Parse the HTML using Cheerio.
4. Search for image elements and metadata.
5. Resolve image URLs.
6. Return the extracted results.

The extractor checks for:

```html
<img src="...">
```

```html
<meta property="og:image" content="...">
```

```html
<meta name="twitter:image" content="...">
```

---

## 📂 Project Structure

```text
Image-Downloader/
├── src/
│   └── app/
│       ├── api/
│       │   ├── download/
│       │   │   └── route.*
│       │   └── extract/
│       │       └── route.*
│       ├── icon.png
│       ├── page.*
│       └── ...
├── public/
│   └── ...
├── package.json
├── next.config.*
├── README.md
└── ...
```

> The exact structure may vary depending on the current Next.js configuration.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

* **Node.js**
* **npm**

---

### 1. Clone the Repository

```bash
git clone https://github.com/Subhan-Haider/Image-Downloader.git
```

Navigate into the project:

```bash
cd Image-Downloader
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Start the Development Server

```bash
npm run dev
```

---

### 4. Open the Application

Open your browser and visit:

```text
http://localhost:3000
```

---

## 🏗️ Production Build

Create an optimized production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

---

## ⚙️ Environment Variables

If your deployment requires environment variables, create a `.env.local` file:

```env
# Add your environment variables here
```

Do not commit secrets, API keys, or private credentials to the repository.

---

## 🔒 Privacy & Security

Image Downloader is designed to process URLs through the application's backend when necessary.

Only submit URLs and content that you are authorized to access or download.

The application is **not intended to bypass**:

* Authentication
* Paywalls
* Access controls
* Private content
* Website security restrictions

Users are responsible for ensuring that downloaded content can legally and appropriately be accessed and used.

---

## ⚠️ Limitations

Some websites may prevent automated requests or image extraction.

Extraction results can vary depending on:

* Website security settings
* Authentication requirements
* JavaScript-rendered content
* Hotlink protection
* Robots restrictions
* Network availability
* Image accessibility
* Website-specific HTML structure

The current extractor primarily works with image URLs that are available in the webpage's HTML or supported metadata.

---

## 🗺️ Roadmap

Future improvements may include:

* [ ] ZIP export for bulk downloads
* [ ] Image format conversion
* [ ] Image compression
* [ ] Download history
* [ ] Advanced image filtering
* [ ] Image dimension filtering
* [ ] Better support for dynamically loaded images
* [ ] Drag-and-drop URLs
* [ ] Duplicate image detection
* [ ] Download all images with one click
* [ ] Improved mobile experience
* [ ] Dark/light theme options

---

## 🤝 Contributing

Contributions, bug reports, and feature requests are welcome.

### Contribute

1. Fork the repository.
2. Create a new branch:

```bash
git checkout -b feature/my-feature
```

3. Make your changes.
4. Test the application.
5. Commit your changes:

```bash
git commit -m "Add my feature"
```

6. Push your branch:

```bash
git push origin feature/my-feature
```

7. Open a Pull Request.

---

## 🐛 Bug Reports

If you find a bug, please open a GitHub issue and include:

* What you were trying to do
* The URL or type of webpage involved, if appropriate
* What happened
* What you expected to happen
* Browser and operating system
* Relevant error messages or screenshots

---

## 📬 Support

For questions, suggestions, or feature requests:

* 📧 **Email:** [support@subhan.tech](mailto:support@subhan.tech)
* 🐙 **GitHub:** [Subhan-Haider](https://github.com/Subhan-Haider)
* 🌐 **Live Demo:** [image.subhan.tech](https://image.subhan.tech/)
* 🔒 **Privacy Policy:** [subhan.tech/privacy](https://subhan.tech/privacy)

---

## 📄 License

This project is licensed under the **MIT License**.

You are free to use, modify, and distribute the software according to the terms of the license.

---

<p align="center">
  <img src="https://raw.githubusercontent.com/Subhan-Haider/Image-Downloader/master/src/app/icon.png" width="64" alt="Image Downloader">
</p>

<p align="center">
  Made with ❤️ by <strong>Subhan Haider</strong>
</p>

<p align="center">
  <a href="https://image.subhan.tech/">🚀 Live Demo</a>
  •
  <a href="https://github.com/Subhan-Haider/Image-Downloader">📦 GitHub Repository</a>
</p>
