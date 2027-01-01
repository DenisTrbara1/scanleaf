import { UseCasePage } from "@/components/UseCasePage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Scanned documents in 50+ languages to clean Markdown",
  description:
    "Turn scanned reports, books, manuals and archives in 50+ languages into clean Markdown for Obsidian and AI.",
  path: "/multilanguage-documents",
});

export default function MultilanguagePage() {
  return (
    <UseCasePage
      kicker="For readers, teams and archives in any language"
      title="Scanned documents in 50+ languages, to clean Markdown"
      lead="Reports, books, letters and old archives in the languages you use. Turn them into text you can search, copy and use again."
      related={[
        {
          href: "/scanned-pdf-to-markdown",
          title: "Scanned PDF to Markdown",
          text: "How a scan becomes a finished file.",
        },
        {
          href: "/make-pdf-searchable",
          title: "Make a scanned PDF searchable",
          text: "Find words in old files from any language.",
        },
        {
          href: "/thesis-scan",
          title: "Scanned thesis and papers",
          text: "Sources and papers you need to quote.",
        },
      ]}
    >
      <h2>The same problem, in every language</h2>
      <p>
        Important papers often exist only as scans: reports, library books,
        manuals, letters and family records. Some are in a language you speak
        every day. Some are in a second language you read slowly. Search tools
        cannot see inside them. Copying takes forever. Free converters scramble
        accents, mix columns and break tables.
      </p>
      <p>
        Scanleaf reads the scanned page and gives back clean Markdown. Titles
        become headings. Lists keep their order. Tables come back as real
        tables. It works in 50+ languages, including English, German, Japanese,
        Hindi, Indonesian, French, Italian, Spanish, Portuguese, Russian and
        Mandarin. Mixed-language documents are fine too.
      </p>

      <h2>Works with Obsidian and AI tools</h2>
      <p>
        Save the .md file in your Obsidian vault and find a paragraph from a
        report five years old in seconds. Paste a section into an AI chat to
        summarise it, translate it or compare two sources. There are no
        settings to learn. You send pages and get a finished file, with no
        cleanup by hand. It is built for people who just want the file done.
      </p>

      <h2>Start with your most important document</h2>
      <p>
        Pick the document you most want to read again. Reserve 500 pages now
        and send it when the tool opens. A free test is also coming soon: 3
        pages a day. Reserve before launch and your first 500 pages cost $6
        (normal price $9), and credits never expire.
        If the result is not clean, tell us. Your feedback shapes what we build
        next.
      </p>
    </UseCasePage>
  );
}
