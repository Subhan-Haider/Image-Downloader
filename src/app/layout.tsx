import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Image Downloader",
  description: "Download any image directly to your device securely and quickly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
