"use client";

import { useState } from "react";
import { Clipboard, Check, Github, Coffee } from "lucide-react";
import N8nDemo from "@/app/components/N8nDemo";
import Image from "next/image";
import Link from "next/link";

const convertToTelegramMarkdownV2 = async (
  rawMarkdown: string
): Promise<string> => {
  if (!rawMarkdown) return "";
  const response = await fetch(process.env.NEXT_PUBLIC_API_URL!, {
    method: "POST",
    body: JSON.stringify({ markdown: rawMarkdown }),
  });

  const { data } = await response.json();
  return data.telegram_text;
};

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Convert the input text using our logic
  const handleConvert = async () => {
    setIsLoading(true);
    setOutputText(await convertToTelegramMarkdownV2(inputText));
    setIsLoading(false);
  };

  // Copy the output text to the clipboard
  const handleCopy = async () => {
    if (!outputText) return;
    try {
      await navigator.clipboard.writeText(outputText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000); // Reset icon after 2 seconds
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-4 lg:p-24 bg-base-200">
      {/* Hero section with primary keyword in h1 */}
      <header className="w-full max-w-5xl">
        <div className="flex flex-col md:flex-row items-center justify-center mb-4 gap-4">
          <Image
            src={"/icon-192.png"}
            width={50}
            height={50}
            alt="md2tg — Markdown to Telegram Converter"
          />
          <h1 className="text-2xl md:text-4xl font-bold text-center">
            Markdown to Telegram Converter
          </h1>
        </div>
        <p className="text-center text-base-content/70 mb-8 max-w-2xl mx-auto">
          Convert standard Markdown to Telegram MarkdownV2 format instantly.
          Paste your Markdown, hit convert, and copy the result — ready to use
          with the Telegram Bot API.
        </p>
      </header>

      {/* Converter tool section */}
      <section aria-label="Markdown to Telegram converter tool" className="w-full max-w-5xl">
        <div className="flex flex-col gap-2 md:grid md:grid-cols-3 md:grid-rows-1 items-center justify-center">
          {/* Input TextArea */}
          <fieldset className="fieldset w-full">
            <legend className="fieldset-legend">Raw Markdown</legend>
            <textarea
              className="textarea h-48 border-2 w-full"
              placeholder="Paste your Markdown here..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            ></textarea>
          </fieldset>

          {/* Convert Button */}
          <div className="flex justify-center">
            <button className="btn btn-primary" onClick={handleConvert}>
              {isLoading ? <span className="loading"></span> : "Convert"}
            </button>
          </div>

          {/* Output TextArea with Copy Button */}
          <fieldset className="fieldset relative w-full">
            <legend className="fieldset-legend">Telegram MarkdownV2</legend>
            <textarea
              className="textarea h-48 border-2 w-full"
              placeholder="Converted Telegram MarkdownV2 will appear here..."
              disabled
              value={outputText}
            ></textarea>
            <button
              className="btn btn-ghost btn-sm absolute bottom-1 right-1"
              onClick={handleCopy}
              disabled={!outputText}
              aria-label="Copy to clipboard"
            >
              {isCopied ? (
                <Check size={20} className="text-success" />
              ) : (
                <Clipboard size={20} />
              )}
            </button>
          </fieldset>
        </div>
      </section>

      {/* Integration sections */}
      <section className="w-full max-w-5xl mt-10">
        <h2 className="divider text-2xl">Use via API</h2>
        <p className="text-base-content/70 mb-4">
          Integrate the markdown to Telegram converter directly into your
          application with a simple POST request. Send Markdown and receive
          properly escaped MarkdownV2 ready for the Telegram Bot API.
        </p>
        <div className="my-10">
          <div className="mockup-code">
            <pre data-prefix="$">
              <code>
                {`curl -X POST https://api.md2tg.projectstain.dev/ -d '{"markdown":"# hello world"}'`}
              </code>
            </pre>
          </div>
        </div>
        <h2 className="divider text-2xl" id="use-via-n8n">Use via n8n</h2>
        <p className="text-base-content/70 mb-4">
          Automate Telegram message formatting in your n8n workflows. The
          converter works as an HTTP Request node so you can process Markdown
          content before sending it to Telegram.
        </p>
        <div className="my-10">
          <N8nDemo />
        </div>
      </section>

      {/* SEO content section */}
      <section className="w-full max-w-5xl mt-10">
        <h2 className="text-2xl font-bold mb-4">
          Why Use a Markdown to Telegram Converter?
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <article className="card bg-base-100 shadow-sm">
            <div className="card-body">
              <h3 className="card-title text-lg">Automatic Escaping</h3>
              <p>
                Telegram MarkdownV2 requires special characters like{" "}
                <code>.</code>, <code>!</code>, and <code>-</code> to be escaped
                with backslashes. This converter handles all escaping
                automatically so your messages render correctly.
              </p>
            </div>
          </article>
          <article className="card bg-base-100 shadow-sm">
            <div className="card-body">
              <h3 className="card-title text-lg">Telegram Bot API Ready</h3>
              <p>
                The output is fully compatible with Telegram&apos;s{" "}
                <code>sendMessage</code> API using{" "}
                <code>parse_mode: &quot;MarkdownV2&quot;</code>. Convert your
                content once and send it directly to any Telegram chat or
                channel.
              </p>
            </div>
          </article>
          <article className="card bg-base-100 shadow-sm">
            <div className="card-body">
              <h3 className="card-title text-lg">API &amp; Automation</h3>
              <p>
                Beyond the web interface, md2tg provides a free REST API and n8n
                integration. Automate your Telegram bot content pipeline with a
                single HTTP call.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* FAQ section for long-tail keywords */}
      <section className="w-full max-w-5xl mt-10">
        <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <details className="collapse collapse-arrow bg-base-100">
            <summary className="collapse-title font-medium">
              What is Telegram MarkdownV2?
            </summary>
            <div className="collapse-content text-base-content/80">
              <p>
                MarkdownV2 is Telegram&apos;s formatting syntax for bot messages.
                It supports bold, italic, underline, strikethrough, spoilers,
                inline code, code blocks, and links — but requires special
                characters to be escaped with a backslash. This converter
                handles the escaping automatically.
              </p>
            </div>
          </details>
          <details className="collapse collapse-arrow bg-base-100">
            <summary className="collapse-title font-medium">
              How do I convert Markdown to Telegram format?
            </summary>
            <div className="collapse-content text-base-content/80">
              <p>
                Paste your standard Markdown into the input field above and
                click &quot;Convert.&quot; The tool instantly transforms it into
                Telegram-compatible MarkdownV2 with all necessary character
                escaping applied. Copy the result and use it with the Telegram
                Bot API.
              </p>
            </div>
          </details>
          <details className="collapse collapse-arrow bg-base-100">
            <summary className="collapse-title font-medium">
              Can I use the markdown to Telegram converter API for free?
            </summary>
            <div className="collapse-content text-base-content/80">
              <p>
                Yes. The md2tg REST API is free to use. Send a POST request to{" "}
                <code>https://api.md2tg.projectstain.dev/</code> with your
                Markdown content and receive the converted MarkdownV2 in the
                response. There are no API keys or sign-ups required.
              </p>
            </div>
          </details>
          <details className="collapse collapse-arrow bg-base-100">
            <summary className="collapse-title font-medium">
              Which Markdown features are supported?
            </summary>
            <div className="collapse-content text-base-content/80">
              <p>
                The converter supports headings, bold, italic, strikethrough,
                inline code, code blocks with language syntax, links, and nested
                formatting. It uses the{" "}
                <Link
                  href="https://www.npmjs.com/package/telegramify-markdown"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  telegramify-markdown
                </Link>{" "}
                library under the hood for accurate conversion.
              </p>
            </div>
          </details>
        </div>
      </section>

      {/* Guides section */}
      <section className="w-full max-w-5xl mt-10">
        <h2 className="text-2xl font-bold mb-4">Telegram Markdown Guides</h2>
        <ul className="list-disc ml-5 space-y-2">
          <li>
            <Link href="/guides/telegram-cant-parse-entities" className="link">
              Fix &ldquo;Bad Request: can&apos;t parse entities&rdquo;
            </Link>
          </li>
          <li>
            <Link href="/guides/telegram-markdownv2-escaping" className="link">
              MarkdownV2 escaping: the complete reference
            </Link>
          </li>
          <li>
            <Link href="/guides/how-to-use-markdown-in-telegram" className="link">
              How to use Markdown in Telegram
            </Link>
          </li>
        </ul>
      </section>

      <footer className="footer footer-center p-10 bg-base-200 text-base-content rounded mt-10">
        <aside>
          <p>
            Built using{" "}
            <Link
              href="https://www.npmjs.com/package/telegramify-markdown"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              telegramify-markdown
            </Link>{" "}
            and{" "}
            <Link
              href="https://developers.cloudflare.com/workers/"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Cloudflare Workers & Pages
            </Link>
            .
            <br />
            This project is fully open source and developed using{" "}
            <Link
              href="https://turbo.build/repo"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Turborepo
            </Link>
            .
            <br />
            Built by{" "}
            <Link
              href="https://reallyniceday.com/projects/"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Stan @ ReallyNiceDay
            </Link>
            {" — "}check out my other projects:{" "}
            <Link
              href="https://mocky.pro?ref=md2tg"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Mocky.pro
            </Link>{" "}
            &{" "}
            <Link
              href="https://www.peekatube.com?ref=md2tg"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              PeekaTube
            </Link>
          </p>
        </aside>
        <nav>
          <div className="grid grid-flow-col gap-4">
            <Link
              href="https://github.com/haotiencheng/md2tg-monorepo"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-circle"
              aria-label="GitHub Repository"
            >
              <Github size={24} />
            </Link>
            <Link
              href="https://buymeacoffee.com/projectstain"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-circle border-2 border-yellow-400 bg-yellow-400 hover:bg-yellow-500 hover:border-yellow-500 hover:scale-110 transition-all duration-200 shadow-lg hover:shadow-xl"
              aria-label="Buy Me a Coffee"
              style={{ color: '#000' }}
            >
              <Coffee size={24} />
            </Link>
          </div>
        </nav>
      </footer>
    </main>
  );
}
