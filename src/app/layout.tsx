import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Footer from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { mainFont } from "@/util/font";

export const metadata: Metadata = {
  metadataBase: new URL("https://rixia.dev"),
  title: { default: "rixia.dev", template: "%s | rixia.dev" },
  description: "rixiaの個人サイト・ブログ。技術系の記事や日常のことを書いています。",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [
        { title: "Blog RSS Feed", url: "/blog/feed.xml" },
        { title: "Scribble RSS Feed", url: "/scribble/feed.xml" },
      ],
    },
  },
  openGraph: {
    title: "rixia.dev",
    description: "rixiaの個人サイト・ブログ。技術系の記事や日常のことを書いています。",
    type: "website",
    url: "https://rixia.dev",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning className={mainFont.className}>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider attribute="class" enableSystem defaultTheme="system">
          <Header />
          {/* iOSなどでbackground */}
          <div className="flex-1">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
