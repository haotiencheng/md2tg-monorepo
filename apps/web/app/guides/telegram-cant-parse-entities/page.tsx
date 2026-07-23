import type { Metadata } from "next";
import Link from "next/link";
import GuideLayout from "@/app/components/GuideLayout";

export const metadata: Metadata = {
  title: "Fix Telegram “Bad Request: can't parse entities” Error | md2tg",
  description:
    "Telegram bot returning 400 Bad Request: can't parse entities? The cause is almost always an unescaped MarkdownV2 character. Here is every cause and fix, with code.",
  alternates: { canonical: "/guides/telegram-cant-parse-entities" },
  openGraph: {
    title: "Fix Telegram “can't parse entities” (400 Bad Request)",
    description:
      "Every cause of Telegram's can't parse entities error and how to fix it: reserved characters, parse_mode mismatch, unclosed entities.",
    type: "article",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does Telegram's can't parse entities error mean?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Bot API could not parse the formatting in your message text. With parse_mode MarkdownV2, any reserved character that is not part of formatting must be escaped with a backslash. One unescaped dot or hyphen is enough to fail the whole request with 400 Bad Request.",
      },
    },
    {
      "@type": "Question",
      name: "Which characters must be escaped in Telegram MarkdownV2?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "These 18 characters must be escaped with a preceding backslash in regular text: _ * [ ] ( ) ~ ` > # + - = | { } . !",
      },
    },
    {
      "@type": "Question",
      name: "How do I stop escaping MarkdownV2 by hand?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Convert standard Markdown to MarkdownV2 automatically with the telegramify-markdown library, or paste your text into the free md2tg online converter which escapes every reserved character for you.",
      },
    },
  ],
};

export default function Page() {
  return (
    <GuideLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <h1>
        Fix Telegram&apos;s &ldquo;Bad Request: can&apos;t parse
        entities&rdquo; error
      </h1>
      <p>
        You call <code>sendMessage</code> with{" "}
        <code>parse_mode: &quot;MarkdownV2&quot;</code> and Telegram answers:
      </p>
      <pre>
        <code>{`400 Bad Request: can't parse entities: Character '.' is reserved
and must be escaped with the preceding '\\'`}</code>
      </pre>
      <p>
        The message text contains a character that MarkdownV2 treats as syntax.
        One unescaped dot is enough — Telegram rejects the whole message. Here
        is every cause, most common first.
      </p>

      <h2>Cause 1: unescaped reserved characters</h2>
      <p>
        In MarkdownV2, these <strong>18 characters</strong> are reserved and
        must be escaped with a backslash anywhere they appear as plain text:
      </p>
      <pre>
        <code>{`_ * [ ] ( ) ~ \` > # + - = | { } . !`}</code>
      </pre>
      <p>
        That includes characters inside ordinary sentences: the dot at the end
        of this one, the hyphen in &ldquo;e-mail&rdquo;, the exclamation mark
        in &ldquo;Hi!&rdquo;. A minimal escape function:
      </p>
      <h3>JavaScript</h3>
      <pre>
        <code>{`const escapeMdV2 = (text) =>
  text.replace(/[_*[\\]()~\`>#+\\-=|{}.!]/g, "\\\\$&");`}</code>
      </pre>
      <h3>Python</h3>
      <pre>
        <code>{`import re

def escape_md_v2(text: str) -> str:
    return re.sub(r"([_*\\[\\]()~\`>#+\\-=|{}.!])", r"\\\\\\1", text)`}</code>
      </pre>
      <p>
        Note these functions escape <em>everything</em>, including characters
        you meant as formatting. Escape only the plain-text parts, or use a
        real converter (see below).
      </p>

      <h2>Cause 2: parse_mode mismatch</h2>
      <p>
        Legacy <code>Markdown</code> and <code>MarkdownV2</code> have different
        rules. Text written for one fails under the other — for example{" "}
        <code>__underline__</code> is MarkdownV2-only, and legacy Markdown does
        not require escaping dots. Check which mode your call actually sends;
        many libraries default to legacy <code>Markdown</code>.
      </p>

      <h2>Cause 3: unclosed entities</h2>
      <p>
        Every <code>*bold*</code>, <code>_italic_</code> or backtick pair must
        close. A stray <code>*</code> from an LLM response or user input opens
        an entity that never ends:
      </p>
      <pre>
        <code>{`can't parse entities: Can't find end of the entity starting at byte offset 42`}</code>
      </pre>
      <p>
        This variant of the error is common in bots that forward AI-generated
        Markdown straight to Telegram.
      </p>

      <h2>Cause 4: special contexts have their own rules</h2>
      <ul>
        <li>
          Inside <code>pre</code> and <code>code</code> entities, escape only{" "}
          <code>`</code> and <code>\</code>.
        </li>
        <li>
          Inside link and custom-emoji URLs like{" "}
          <code>[text](https://example.com)</code>, escape only <code>)</code>{" "}
          and <code>\</code>.
        </li>
      </ul>

      <h2>The reliable fix: convert, don&apos;t hand-escape</h2>
      <p>
        Hand-escaping breaks the moment your text mixes real formatting with
        plain text. Two options that handle it correctly:
      </p>
      <ul>
        <li>
          <a
            href="https://www.npmjs.com/package/telegramify-markdown"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            telegramify-markdown
          </a>{" "}
          (npm) — converts standard Markdown to valid MarkdownV2 in code.
        </li>
        <li>
          <Link href="/" className="link">
            The free md2tg converter
          </Link>{" "}
          — paste Markdown, copy valid MarkdownV2. Also callable{" "}
          <Link href="/#use-via-n8n" className="link">
            as an API from n8n
          </Link>{" "}
          or any HTTP client.
        </li>
      </ul>
      <p>
        Alternatively, switch to <code>parse_mode: &quot;HTML&quot;</code> —
        HTML mode only requires escaping <code>&lt;</code>, <code>&gt;</code>{" "}
        and <code>&amp;</code>, which is easier to get right.
      </p>

      <h2>Related guides</h2>
      <ul>
        <li>
          <Link href="/guides/telegram-markdownv2-escaping" className="link">
            Telegram MarkdownV2 escaping: the complete reference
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
