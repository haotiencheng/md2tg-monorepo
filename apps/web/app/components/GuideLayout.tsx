import Image from "next/image";
import Link from "next/link";

export default function GuideLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="min-h-screen bg-base-200">
      <div className="mx-auto w-full max-w-3xl px-4 py-10 lg:py-16">
        <nav className="mb-10 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80">
            <Image src="/icon-192.png" width={36} height={36} alt="md2tg icon" />
            <span className="text-lg font-bold">md2tg</span>
          </Link>
          <span className="text-base-content/40">/</span>
          <Link href="/guides" className="link link-hover text-sm">
            Guides
          </Link>
        </nav>
        <article className="space-y-6 leading-relaxed [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_p]:text-base [&_li]:ml-5 [&_ul]:list-disc [&_ol]:list-decimal [&_table]:w-full [&_code]:rounded [&_code]:bg-base-300 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-sm [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-neutral [&_pre]:p-4 [&_pre]:text-neutral-content [&_pre_code]:bg-transparent [&_pre_code]:p-0">
          {children}
        </article>
        <div className="card mt-12 bg-base-100 shadow">
          <div className="card-body items-center text-center">
            <h2 className="card-title">Skip the manual escaping</h2>
            <p>
              Paste your Markdown into the free md2tg converter and get valid
              Telegram MarkdownV2 out — every reserved character escaped for
              you.
            </p>
            <div className="card-actions mt-2">
              <Link href="/" className="btn btn-primary">
                Open the converter
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
