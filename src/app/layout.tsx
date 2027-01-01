import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Scanleaf — Scanned PDFs and books to clean Markdown",
    template: "%s · Scanleaf",
  },
  description:
    "Scanned PDFs and books, in 50+ languages, to clean Markdown for Obsidian and AI.",
  openGraph: {
    type: "website",
    siteName: "Scanleaf",
    url: SITE_URL,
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
