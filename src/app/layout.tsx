import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

// Change this when the site moves to its own domain (for example https://scanleaf.app).
// Next uses it to make the shared-link image URL absolute.
const siteUrl = "https://scanleaf-three.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Scanleaf — Scanned PDFs and books to clean Markdown",
    template: "%s · Scanleaf",
  },
  description:
    "Scanned PDFs and books, in 50+ languages, to clean Markdown for Obsidian and AI.",
  openGraph: {
    type: "website",
    siteName: "Scanleaf",
    url: siteUrl,
    title: "Scanleaf — Scanned PDFs and books to clean Markdown",
    description:
      "Scanned PDFs and books, in 50+ languages, to clean Markdown for Obsidian and AI.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scanleaf — Scanned PDFs and books to clean Markdown",
    description:
      "Scanned PDFs and books, in 50+ languages, to clean Markdown for Obsidian and AI.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f766e",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
