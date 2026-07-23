import type { Metadata } from "next";
import Link from "next/link";
import GuideLayout from "@/app/components/GuideLayout";

export const metadata: Metadata = {
  title: "Telegram MarkdownV2 Escaping: Complete Reference | md2tg",
  description:
    "Every MarkdownV2 rule in one page: all 18 reserved characters, syntax table for bold/italic/spoiler/links, context-specific escaping, and copy-paste escape functions.",
  alternates: { canonical: "/guides/telegram-markdownv2-escaping" },
  openGraph: {
    title: "Telegram MarkdownV2 Escaping: Complete Reference",
    description:
      "All 18 reserved characters, full syntax table, context-specific escape rules, and escape functions for JavaScript and Python.",
    type: "article",
  },
};

const rows: [string, string][] = [
  ["Bold", "*bold text*"],
  ["Italic", "_italic text_"],
  ["Underline", "__underline__"],
  ["Strikethrough", "~strikethrough~"],
  ["Spoiler", "||spoiler||"],
  ["Inline code", "`inline code`"],
  ["Code block", "```python\ncode here\n```"],
  ["Link", "[label](https://example.com/)"],
  ["User mention", "[name](tg://user?id=123456789)"],
  ["Custom emoji", "![👍](tg://emoji?id=5368324170671202286)"],
  ["Block quote", "> quoted line"],
  ["Expandable quote", "**> hidden until expanded||"],
];

export default function Page() {
  return (
    <GuideLayout>
      <h1>Telegram MarkdownV2 escaping: the complete reference</h1>
      <p>
        MarkdownV2 is the strictest of Telegram&apos;s three parse modes. It
        supports the most formatting, but any reserved character used as plain
        text must be escaped with a backslash — or the Bot API rejects the
        message with{" "}
        <Link href="/guides/telegram-cant-parse-entities" className="link">
          400: can&apos;t parse entities
        </Link>
        .
      </p>

      <h2>The 18 reserved characters</h2>
      <p>Escape each of these with a preceding backslash in regular text:</p>
      <pre>
        <code>{`_ * [ ] ( ) ~ \` > # + - = | { } . !`}</code>
      </pre>
      <p>
        Frequent offenders in real messages: <code>.</code> (every sentence),{" "}
        <code>-</code> (lists, ranges, compound words), <code>!</code>,{" "}
        <code>#</code> (issue numbers), <code>+</code> (phone numbers),{" "}
        <code>(</code> <code>)</code> (asides like this one).
      </p>

      <h2>Formatting syntax</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>Style</th>
              <th>MarkdownV2 syntax</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([style, syntax]) => (
              <tr key={style}>
                <td>{style}</td>
                <td>
                  <code className="whitespace-pre-wrap">{syntax}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Entities can nest (bold inside italic, spoiler around links), but{" "}
        <code>code</code> and <code>pre</code> cannot contain other entities.
        Ambiguity trap: italic followed immediately by underline needs an
        empty separator — <code>{"_italic_\\r__underline__"}</code>.
      </p>

      <h2>Context-specific rules</h2>
      <ul>
        <li>
          <strong>Regular text:</strong> escape all 18 characters above.
        </li>
        <li>
          <strong>
            Inside <code>`code`</code> and <code>```pre```</code>:
          </strong>{" "}
          escape only <code>`</code> and <code>\</code>.
        </li>
        <li>
          <strong>Inside link/emoji URLs</strong> (the part in parentheses):
          escape only <code>)</code> and <code>\</code>.
        </li>
      </ul>
      <p>
        This context sensitivity is why one global escape function is not
        enough — it would corrupt your code blocks and URLs.
      </p>

      <h2>Escape functions</h2>
      <p>For plain-text segments only:</p>
      <h3>JavaScript</h3>
      <pre>
        <code>{`const escapeMdV2 = (text) =>
  text.replace(/[_*[\\]()~\`>#+\\-=|{}.!]/g, "\\\\$&");

const escapeCode = (text) => text.replace(/[\`\\\\]/g, "\\\\$&");
const escapeUrl = (url) => url.replace(/[)\\\\]/g, "\\\\$&");`}</code>
      </pre>
      <h3>Python</h3>
      <pre>
        <code>{`import re

def escape_md_v2(text: str) -> str:
    return re.sub(r"([_*\\[\\]()~\`>#+\\-=|{}.!])", r"\\\\\\1", text)

# python-telegram-bot ships one too:
# from telegram.helpers import escape_markdown
# escape_markdown(text, version=2)`}</code>
      </pre>

      <h2>Or skip all of this</h2>
      <p>
        If your source text is standard Markdown (README files, LLM output,
        CMS content), converting beats escaping:{" "}
        <a
          href="https://www.npmjs.com/package/telegramify-markdown"
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          telegramify-markdown
        </a>{" "}
        in code, or the{" "}
        <Link href="/" className="link">
          free md2tg converter
        </Link>{" "}
        in the browser or via HTTP from n8n and other automation tools.
      </p>

      <h2>Related guides</h2>
      <ul>
        <li>
          <Link href="/guides/telegram-cant-parse-entities" className="link">
            Fix &ldquo;Bad Request: can&apos;t parse entities&rdquo;
          </Link>
        </li>
        <li>
          <Link
            href="/guides/how-to-use-markdown-in-telegram"
            className="link"
          >
            How to use Markdown in Telegram (app and bots)
          </Link>
        </li>
      </ul>
    </GuideLayout>
  );
}
