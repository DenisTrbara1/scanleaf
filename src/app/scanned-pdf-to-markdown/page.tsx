import { UseCasePage } from "@/components/UseCasePage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Scanned PDF to Markdown",
  description:
    "Turn a scanned PDF into clean Markdown with real headings, lists and tables. For Obsidian and AI. Founding offer: $6 for 500 pages.",
  path: "/scanned-pdf-to-markdown",
});

const related = [
  {
    href: "/pdf-to-obsidian",
    title: "PDF to Obsidian",
    text: "Put your new Markdown notes into your vault.",
  },
  {
    href: "/make-pdf-searchable",
    title: "Make a scanned PDF searchable",
    text: "For old files you want to find things in.",
  },
  {
    href: "/thesis-scan",
    title: "Scanned thesis and papers",
    text: "For old research you need to quote again.",
  },
];

export default function ScannedPdfToMarkdownPage() {
  return (
    <UseCasePage
      kicker="Start here"
      title="Scanned PDF to Markdown, without the cleanup"
      lead="Send a scanned PDF. Get back clean Markdown with real headings, lists and tables. No settings and no manual fixes."
      related={related}
    >
      <h2>Why copy and paste does not work</h2>
      <p>
        A scanned PDF is a stack of pictures. Each page is a photo of paper.
        Your PDF reader can show the page, but it cannot select the words. Some
        scanners add a hidden text layer, but that layer often has wrong words,
        broken lines and columns in the wrong order.
      </p>
      <p>
        Copy and paste gives you a wall of text. Headings lose their level.
        Lists run together. Tables fall apart. You spend an hour cleaning it,
        and the result still does not match the page.
      </p>

      <h2>What you get</h2>
      <p>
        Scanleaf reads each scanned page and gives back a Markdown file. The
        main title becomes a top heading. Section titles, lists and numbered
        steps stay in order. Tables come back as real Markdown tables. The file
        opens in any text editor.
      </p>
      <p>
        The text is plain. You can search it, link it, quote it or paste it
        into an AI chat. Scanleaf also reads scans in 50+ languages, so
        documents that mix languages are fine.
      </p>

      <h2>How it works</h2>
      <p>
        The tool is still in the making. There is no upload box yet. You
        reserve pages today. When the tool opens, you get an email with a link.
        You send in your scanned pages, and you get clean Markdown files back.
        There is nothing to install and no settings to learn.
      </p>

      <h2>What it costs</h2>
      <p>
        Reserve before launch and your first 500 pages cost $6. The normal
        price after launch is $9 for 500 pages. Credits never expire, and you
        pay only when the tool opens. A free test with 3 pages a day starts at
        the same time, so you can try one page before you pay.
      </p>

      <h2>What works best</h2>
      <p>
        Clear printed text gives the best result. Old copies, yellowed paper
        and uneven margins are fine. Handwriting is hard for every tool today.
        We will test it and tell you clearly what works.
      </p>
    </UseCasePage>
  );
}
