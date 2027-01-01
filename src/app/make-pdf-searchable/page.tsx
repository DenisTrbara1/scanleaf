import { UseCasePage } from "@/components/UseCasePage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Make a Scanned PDF Searchable",
  description:
    "Make a scanned PDF searchable again. Turn old scans and reports into clean text you can find, copy and quote. $6 for 500 pages before launch.",
  path: "/make-pdf-searchable",
});

const related = [
  {
    href: "/scanned-pdf-to-markdown",
    title: "Scanned PDF to Markdown",
    text: "How a scan becomes a finished file.",
  },
  {
    href: "/old-manual",
    title: "Old manuals",
    text: "Find one torque value or part number in seconds.",
  },
  {
    href: "/multilanguage-documents",
    title: "Multilanguage documents",
    text: "Old files in 50+ languages.",
  },
];

export default function MakePdfSearchablePage() {
  return (
    <UseCasePage
      kicker="For old files and archives"
      title="Make a scanned PDF searchable again"
      lead="Find the sentence you need in old scans. Turn the pages into clean text, then search it like any note."
      related={related}
    >
      <h2>Why search cannot see inside a scan</h2>
      <p>
        A scanned PDF is a set of page images. The words on the page do not
        exist as text, so Ctrl+F finds nothing. Tools that read letters from
        page images are called OCR. They help, but many free tools give raw
        text with broken lines, mixed columns and lost tables. You can search
        it, yet reading it is still work.
      </p>

      <h2>From page image to text you can find</h2>
      <p>
        Scanleaf reads the scanned page and gives back clean Markdown. Headings
        keep their place. Lists and numbered steps stay in order. Tables come
        back as tables. Then you can search the file in Obsidian, in any text
        editor or in your file manager. Find one torque value, one case number
        or one name in seconds.
      </p>
      <p>
        Old reports, letters, manuals, archive folders and family papers all
        work. Scans in 50+ languages are fine. Clear printed text gives the
        best result. Handwriting is hard for every tool today, and we will
        tell you clearly what works before you pay.
      </p>

      <h2>Keep one searchable copy</h2>
      <p>
        Keep the clean text next to the scan. The scan keeps the look of the
        page. The text makes it useful. Paste it into an AI chat when you need
        a summary or a timeline of old events.
      </p>

      <h2>Reserve your pages</h2>
      <p>
        Reserve 500 pages before launch for $6 (normal price $9). Pay only when
        the tool opens, and credits never expire. Start with the file you
        search for most, and send those pages first. A free test with 3 pages a
        day is also planned.
      </p>
    </UseCasePage>
  );
}
