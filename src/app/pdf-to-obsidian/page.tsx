import { UseCasePage } from "@/components/UseCasePage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "PDF to Obsidian",
  description:
    "Bring scanned PDFs, books and papers into Obsidian as clean Markdown notes. Searchable, linkable and ready for your vault.",
  path: "/pdf-to-obsidian",
});

const related = [
  {
    href: "/scanned-pdf-to-markdown",
    title: "Scanned PDF to Markdown",
    text: "The simple overview of what Scanleaf does.",
  },
  {
    href: "/make-pdf-searchable",
    title: "Make a scanned PDF searchable",
    text: "For old files you cannot search today.",
  },
  {
    href: "/recipe-book",
    title: "Family recipe books",
    text: "Cookbook pages that belong in your vault too.",
  },
];

export default function PdfToObsidianPage() {
  return (
    <UseCasePage
      kicker="For Obsidian users"
      title="PDF to Obsidian: turn scans into clean notes"
      lead="Stop parking PDFs in your vault. Turn scanned pages into Markdown notes you can search, link and trust."
      related={related}
    >
      <h2>A PDF in your vault is still a picture</h2>
      <p>
        Many Obsidian users keep PDFs in a folder next to their notes. It looks
        tidy, but vault search skips the pages. You cannot link to one
        paragraph. You cannot pull one quote into a note. If the PDF is a scan,
        even the PDF search finds nothing.
      </p>

      <h2>Notes that act like notes</h2>
      <p>
        Scanleaf turns scanned PDFs, papers and book pages into clean Markdown.
        Headings follow the page. Lists stay in order. Tables come back as
        tables. Save the file with a .md ending in any folder of your vault.
        Now the page is a real part of your notes.
      </p>
      <p>
        Vault search finds every word. Lists of links point to the note. You
        can quote a passage in a new note or add the same tags you use for
        related projects. Scans in other languages join the same vault too,
        because Scanleaf reads 50+ languages.
      </p>

      <h2>Works with AI chats too</h2>
      <p>
        Plain Markdown is the format AI tools read best. Copy a section from
        the note and paste it into an AI chat to summarise it, translate it or
        compare it with another source. No screenshots and no retyping.
      </p>

      <h2>Try it on one chapter first</h2>
      <p>
        Reserve 500 pages before launch and they cost $6 (normal price $9).
        Credits never expire, and you pay only when the tool opens. When it
        opens, pick the scan you most want in your vault. A free test with 3
        pages a day is also planned, so you can try one page and see how it
        feels in your vault.
      </p>
    </UseCasePage>
  );
}
