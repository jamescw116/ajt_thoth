import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./thoth.css";

export const metadata: Metadata = {
  title: "Ask James Tarot - Thoth and Rider",
  description: "Tarot Card Drawing Tool",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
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
