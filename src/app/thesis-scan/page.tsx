import { UseCasePage } from "@/components/UseCasePage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Scanned thesis and papers to Markdown",
  description:
    "Turn a scanned thesis, journal article or old paper into clean Markdown you can search in Obsidian and use with AI.",
  path: "/thesis-scan",
});

export default function ThesisScanPage() {
  return (
    <UseCasePage
      kicker="For students and researchers"
      title="Turn your scanned thesis into clean Markdown"
      lead="Old papers, bound theses and library scans should be easy to search, quote and reuse. Make them clean text."
      related={[
        {
          href: "/scanned-pdf-to-markdown",
          title: "Scanned PDF to Markdown",
          text: "How the process works, start to finish.",
        },
        {
          href: "/pdf-to-obsidian",
          title: "PDF to Obsidian",
          text: "Keep your chapter notes in your vault.",
        },
        {
          href: "/multilanguage-documents",
          title: "Multilanguage documents",
          text: "Sources from other places, in 50+ languages.",
        },
      ]}
    >
      <h2>Your research, finally searchable</h2>
      <p>
        You wrote it once. Now a copy sits as a scanned PDF in a department
        archive or on an old hard drive. You cannot search it. You cannot copy
        one paragraph into your notes. Free converters break the headings, mix
        the columns and turn every table into noise.
      </p>
      <p>
        Scanleaf reads the scan and gives back clean Markdown. Chapter titles
        become headings. Lists stay in order. Tables come back as tables. Paste
        the file into Obsidian and your whole thesis becomes searchable,
        linkable and easy to quote in your next paper. It also works on the
        sources you collect: journal articles, old reports and scanned book
        chapters in 50+ languages.
      </p>

      <h2>Made for students and researchers</h2>
      <p>
        You do not need to learn a new tool. There are no settings and no
        cleanup pass. You send the pages and get a finished file that opens in
        any text editor. Keep your sources in one vault and find the right
        passage in seconds. Use the same text as context in an AI chat when you
        ask for a summary or a literature review.
      </p>

      <h2>Start with your hardest chapter</h2>
      <p>
        Reserve 500 pages now. When the tool opens, send your worst scan first.
        If the result is not clean, tell us. This is an early demand test, and
        your first pages will shape the product.
      </p>
    </UseCasePage>
  );
}
