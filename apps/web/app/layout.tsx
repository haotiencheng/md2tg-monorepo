import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "@/app/components/GoogleAnalytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://md2tg.projectstain.dev";
const siteName = "md2tg";
const title = "Markdown to Telegram Converter — Convert MD to MarkdownV2 Online";
const description =
  "Free online markdown to Telegram converter. Instantly convert standard Markdown to Telegram MarkdownV2 format. Use the web editor, REST API, or n8n integration to format Telegram bot messages.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "markdown to telegram converter",
    "markdown to telegram",
    "telegram markdown converter",
    "telegram markdownv2",
    "telegram markdownv2 converter",
    "convert markdown to telegram",
    "telegram bot markdown",
    "telegram message formatter",
    "telegramify markdown",
    "md to telegram",
    "md2tg",
    "markdown to telegram api",
    "telegram formatting tool",
  ],
  authors: [
    { name: "Stan @ ReallyNiceDay", url: "https://reallyniceday.com/projects/" },
  ],
  creator: "Stan @ ReallyNiceDay",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Markdown to Telegram Converter",
  alternateName: "md2tg",
  url: siteUrl,
  description,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Convert Markdown to Telegram MarkdownV2",
    "REST API for programmatic access",
    "n8n workflow integration",
    "Real-time conversion",
    "Copy to clipboard",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="wireframe">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <GoogleAnalytics />
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
