import type { Metadata } from "next";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  // Set true when the title must not get the " · Scanleaf" suffix (home page).
  absoluteTitle?: boolean;
};

// Shared metadata for one page: its own title, description, link-preview text
// and canonical URL. The link-preview image comes from app/opengraph-image.tsx.
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageMeta): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Scanleaf",
      url: path,
      title,
      description,
      // Set here too: a page that defines openGraph drops the inherited
      // image from app/opengraph-image.tsx, so point to it again.
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Scanleaf — Scanned PDFs to clean Markdown",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}
