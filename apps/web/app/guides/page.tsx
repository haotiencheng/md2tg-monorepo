import type { Metadata } from "next";
import Link from "next/link";
import GuideLayout from "@/app/components/GuideLayout";

export const metadata: Metadata = {
  title: "Telegram Markdown Guides | md2tg",
  description:
    "Practical guides on Telegram message formatting: fixing the can't parse entities error, MarkdownV2 escaping rules, and using Markdown in the app and Bot API.",
  alternates: { canonical: "/guides" },
};

const guides = [
  {
    href: "/guides/telegram-cant-parse-entities",
    title: "Fix “Bad Request: can't parse entities”",
    blurb:
      "Every cause of Telegram's most common bot error and how to fix each one, with code.",
  },
  {
    href: "/guides/telegram-markdownv2-escaping",
    title: "MarkdownV2 escaping: the complete reference",
    blurb:
      "All 18 reserved characters, the full syntax table, context-specific rules, and escape functions.",
  },
  {
    href: "/guides/how-to-use-markdown-in-telegram",
    title: "How to use Markdown in Telegram",
    blurb:
      "Formatting in the app vs parse_mode in the Bot API — shortcuts, mode comparison, working examples.",
  },
];

export default function Page() {
  return (
    <GuideLayout>
      <h1>Telegram Markdown guides</h1>
      <p>
        Everything about formatting Telegram messages without 400 errors.
      </p>
      <ul className="!list-none space-y-4 [&_li]:!ml-0">
        {guides.map((g) => (
          <li key={g.href}>
            <Link
              href={g.href}
              className="card block bg-base-100 shadow transition-shadow hover:shadow-md"
            >
              <div className="card-body">
                <h2 className="card-title !mt-0 !text-lg">{g.title}</h2>
                <p>{g.blurb}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </GuideLayout>
  );
}
