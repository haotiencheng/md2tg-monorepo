import type { Metadata } from "next";
import Link from "next/link";
import GuideLayout from "@/app/components/GuideLayout";

export const metadata: Metadata = {
  title: "How to Use Markdown in Telegram (App and Bots) | md2tg",
  description:
    "Telegram supports Markdown two ways: formatting shortcuts in the app, and parse_mode for bots. Shortcuts, Markdown vs MarkdownV2 vs HTML comparison, and working sendMessage examples.",
  alternates: { canonical: "/guides/how-to-use-markdown-in-telegram" },
  openGraph: {
    title: "How to Use Markdown in Telegram (App and Bots)",
    description:
      "Formatting in the Telegram app vs parse_mode in the Bot API — shortcuts, mode comparison, and working examples.",
    type: "article",
  },
};

export default function Page() {
  return (
    <GuideLayout>
      <h1>How to use Markdown in Telegram</h1>
      <p>
        Telegram supports Markdown-style formatting in two different places
        with two different rule sets: typing messages{" "}
        <strong>in the app</strong>, and sending messages{" "}
        <strong>through the Bot API</strong>. This guide covers both.
      </p>

      <h2>Formatting in the Telegram app</h2>
      <p>
        Regular chat messages support a small Markdown subset — type the
        markers and Telegram formats on send:
      </p>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>Format</th>
              <th>Type this</th>
              <th>Shortcut (desktop)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Bold</td>
              <td>
                <code>**bold**</code>
              </td>
              <td>Ctrl/Cmd + B</td>
            </tr>
            <tr>
              <td>Italic</td>
              <td>
                <code>__italic__</code>
              </td>
              <td>Ctrl/Cmd + I</td>
            </tr>
            <tr>
              <td>Monospace</td>
              <td>
                <code>`code`</code>
              </td>
              <td>Ctrl/Cmd + Shift + M</td>
            </tr>
            <tr>
              <td>Strikethrough</td>
              <td>
                <code>~~text~~</code>
              </td>
              <td>Ctrl/Cmd + Shift + X</td>
            </tr>
            <tr>
              <td>Spoiler</td>
              <td>
                <code>||spoiler||</code>
              </td>
              <td>Ctrl/Cmd + Shift + P</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        On mobile, select text and use the formatting menu instead. Note the
        app&apos;s markers differ from the Bot API&apos;s: double asterisks in
        the app, single asterisks in MarkdownV2.
      </p>

      <h2>Formatting through the Bot API</h2>
      <p>
        Bots opt into formatting with the <code>parse_mode</code> parameter.
        Three modes exist:
      </p>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>Mode</th>
              <th>Status</th>
              <th>Escaping burden</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>Markdown</code>
              </td>
              <td>Legacy, frozen</td>
              <td>Low, but no underline/spoiler/quotes</td>
            </tr>
            <tr>
              <td>
                <code>MarkdownV2</code>
              </td>
              <td>Current, full features</td>
              <td>
                High — 18 reserved characters,{" "}
                <Link
                  href="/guides/telegram-markdownv2-escaping"
                  className="link"
                >
                  see the escaping reference
                </Link>
              </td>
            </tr>
            <tr>
              <td>
                <code>HTML</code>
              </td>
              <td>Current, full features</td>
              <td>
                Low — only <code>&lt; &gt; &amp;</code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Example: sendMessage with MarkdownV2</h3>
      <pre>
        <code>{`curl -s "https://api.telegram.org/bot<TOKEN>/sendMessage" \\
  -d chat_id=123456789 \\
  -d parse_mode=MarkdownV2 \\
  --data-urlencode 'text=*Deploy finished\\!* Version \`1\\.2\\.3\` is live\\.'`}</code>
      </pre>
      <p>
        Every dot and exclamation mark is escaped — miss one and the API
        returns{" "}
        <Link href="/guides/telegram-cant-parse-entities" className="link">
          400: can&apos;t parse entities
        </Link>
        .
      </p>

      <h3>Example: Node.js</h3>
      <pre>
        <code>{`await fetch(\`https://api.telegram.org/bot\${TOKEN}/sendMessage\`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    chat_id: chatId,
    parse_mode: "MarkdownV2",
    text: escapedText, // must be valid MarkdownV2
  }),
});`}</code>
      </pre>

      <h2>Which mode should you pick?</h2>
      <ul>
        <li>
          <strong>Hand-written bot messages:</strong> HTML — least escaping,
          hardest to break.
        </li>
        <li>
          <strong>Forwarding existing Markdown</strong> (LLM output, READMEs,
          RSS content): MarkdownV2, converted automatically — use{" "}
          <a
            href="https://www.npmjs.com/package/telegramify-markdown"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            telegramify-markdown
          </a>{" "}
          in code or the{" "}
          <Link href="/" className="link">
            free md2tg converter
          </Link>{" "}
          from the browser, n8n, or any HTTP client.
        </li>
        <li>
          <strong>Legacy Markdown:</strong> avoid for new bots — frozen
          feature set, subtle parsing quirks.
        </li>
      </ul>

      <h2>Related guides</h2>
      <ul>
        <li>
          <Link href="/guides/telegram-cant-parse-entities" className="link">
            Fix &ldquo;Bad Request: can&apos;t parse entities&rdquo;
          </Link>
        </li>
        <li>
          <Link href="/guides/telegram-markdownv2-escaping" className="link">
            Telegram MarkdownV2 escaping: the complete reference
          </Link>
        </li>
      </ul>
    </GuideLayout>
  );
}
