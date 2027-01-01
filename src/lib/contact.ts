// ============================================================================
// CHANGE THIS EMAIL ADDRESS TO UPDATE EVERY BUTTON AND FORM ON THE SITE.
// ============================================================================
// Forwarded to denistrbara@gmail.com by Cloudflare Email Routing.
export const CONTACT_EMAIL = "hello@scanleaf.app";

export const RESERVE_SUBJECT = "Reserve 500 pages — $6 founding offer";
export const NOTIFY_SUBJECT = "Notify me: PDF to Markdown";

// ----------------------------------------------------------------------------
// DEMAND TEST ONLY — no backend, no database, no payment, no cookies.
//
// "Reserve 500 pages" opens the visitor's email app with a pre-filled message
// to CONTACT_EMAIL. The free-test signup does the same with its own subject.
//
// WHEN YOU ADD A REAL FORM OR CHECKOUT LATER:
//   1. Reserve button: replace the mailto link in
//      src/components/ReserveButton.tsx with your checkout URL
//      (for example Stripe Payment Links or Lemon Squeezy).
//   2. Free-test signup: replace the redirect in
//      src/components/NotifyForm.tsx with a POST request to your form service
//      (for example Formspree, Mailchimp or a Next.js route handler).
// You do not need to touch any page to make those two changes.
// ----------------------------------------------------------------------------

export function reserveMailto(): string {
  const body = [
    "Hi,",
    "",
    "I want to reserve 500 pages for the founding price of $6 (normal price $9). Please tell me when I can pay and upload my scans.",
    "",
    "Name:",
    "Scans I want to convert (optional):",
  ].join("\n");

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    RESERVE_SUBJECT,
  )}&body=${encodeURIComponent(body)}`;
}

export function notifyMailto(email?: string): string {
  const lines = [
    "Hi,",
    "",
    "Please tell me when the free test opens (3 pages a day).",
  ];

  const clean = email?.trim();
  if (clean) {
    lines.push("", `My email: ${clean}`);
  }

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    NOTIFY_SUBJECT,
  )}&body=${encodeURIComponent(lines.join("\n"))}`;
}
