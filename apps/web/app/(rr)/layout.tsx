import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rajagobalan.com"),
};

/** Root layout for English pages in the new theme. Uses only /rr/site.css. */
export default function RRLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700&family=Inter:wght@400;500;600&display=swap"
        />
        <link rel="stylesheet" href="/rr/site.css" />
        <link rel="stylesheet" href="/rr/markdown.css" />
        {/* Applies the saved light or dark choice before the page paints. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/rr/theme.js" />
      </head>
      <body>{children}</body>
    </html>
  );
}
