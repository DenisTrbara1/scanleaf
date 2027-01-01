// Live domain (Vercel redirects scanleaf.app to www). Change this if the primary
// domain changes. Next uses it to make the shared-link image URL absolute.
export const SITE_URL = "https://www.scanleaf.app";

// Every public page that search engines should index, in menu order.
// Add new pages here so the sitemap stays complete.
export const INDEXABLE_PATHS = [
  "/",
  "/scanned-pdf-to-markdown",
  "/pdf-to-obsidian",
  "/make-pdf-searchable",
  "/thesis-scan",
  "/old-manual",
  "/recipe-book",
  "/key-notes",
  "/multilanguage-documents",
] as const;
