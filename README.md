# 🖼️ Image Downloader

> A modern, fast, and privacy-focused web application for downloading images directly from URLs or extracting images from entire webpages.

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

Try **Image Downloader** online:

**[Open Image Downloader →](https://image.subhan.tech/)**

No installation is required to try the web application.

---

## ✨ Features

### 🔗 Direct Image Downloads

Paste a direct image URL and download the image to your device.

Supports common formats such as:

* JPG / JPEG
* PNG
* WebP
* GIF
* SVG
* And other browser-supported image formats

The backend proxy helps handle common browser CORS restrictions when retrieving remote images.

### 🌐 Webpage Image Extraction

Enter a webpage URL and automatically scan its HTML for available images.

The extractor looks for:

* `<img>` elements
* Open Graph `og:image`
* Twitter Card `twitter:image`

### 📦 Bulk Image Downloads

After scanning a webpage:

* View extracted images in a responsive grid
* Select individual images
* Select multiple images
* Download selected images
* Quickly manage large collections of images

### 🎨 Modern UI

Designed with a polished dark interface featuring:

* Glassmorphism
* Responsive layouts
* Smooth animations
* Clean image previews
* Modern controls
* Mobile-friendly design

---

## 🛠️ Tech Stack

| Technology      | Purpose                    |
| --------------- | -------------------------- |
| **Next.js**     | Full-stack React framework |
| **React**       | User interface             |
| **Vanilla CSS** | Styling and responsive UI  |
| **Cheerio**     | Server-side HTML parsing   |
| **Node.js**     | Backend runtime            |

---

## 📡 API Routes

### `POST /api/download`

Downloads an image from a supplied URL through the server.

**Purpose:**

* Fetch remote images
* Avoid common browser CORS restrictions
* Return the image with appropriate download headers

### `POST /api/extract`

Extracts images from a webpage.

The endpoint:

1. Receives a webpage URL
2. Fetches the webpage HTML
3. Parses the HTML with Cheerio
4. Finds image sources
5. Returns the extracted image URLs

It supports:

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
image-downloader/
├── app/
│   ├── api/
│   │   ├── download/
│   │   │   └── route.*
│   │   └── extract/
│   │       └── route.*
│   ├── page.*
│   └── ...
├── public/
│   └── ...
├── package.json
├── next.config.*
├── README.md
└── ...
```

> The exact structure may vary depending on your current Next.js configuration.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

* Node.js
* npm

### 1. Clone the Repository

```bash
git clone https://github.com/Subhan-Haider/Image-Downloader.git
cd Image-Downloader
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

### 4. Open the Application

Visit:

```text
http://localhost:3000
```

---

## 🏗️ Production Build

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

---

## 🔐 Privacy & Security

Image Downloader is designed to process URLs through the application's backend when necessary.

When using the application, only submit URLs and content that you are authorized to access or download.

The application should not be used to bypass authentication, paywalls, access controls, or other restrictions.

---

## ⚠️ Limitations

Some websites may prevent automated requests or image extraction.

Results can vary depending on:

* Website security settings
* Robots restrictions
* Authentication requirements
* JavaScript-rendered content
* Hotlink protection
* Network availability
* Image URL accessibility

The extractor primarily works with image URLs available in the webpage's HTML.

---

## 🗺️ Roadmap

* [ ] ZIP export for bulk downloads
* [ ] Image format conversion
* [ ] Image compression
* [ ] Download history
* [ ] Improved image detection
* [ ] Better support for dynamically loaded images
* [ ] Drag-and-drop URLs
* [ ] Advanced filtering by image type and dimensions
* [ ] Dark/light theme options

---

## 🤝 Contributing

Contributions, bug reports, and feature requests are welcome.

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Test the application.
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Subhan Haider**

Built with ❤️ using **Next.js, React, and Cheerio**.

<p align="center">
  <a href="https://image.subhan.tech/">🚀 Live Demo</a>
  •
  <a href="https://github.com/Subhan-Haider/Image-Downloader">📦 GitHub Repository</a>
</p>
