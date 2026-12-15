import type { Metadata } from "next";
import DetailPageShell from "@/components/DetailPageShell";
import MarkdownArticle from "@/components/MarkdownArticle";
import { getLegalCopy } from "@/lib/legal-pages";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const copy = getLegalCopy("terms", locale);

  return {
    title: `${copy.title} | Rajkumar Rajagobalan`,
    description: copy.summary,
    alternates: {
      canonical: `https://www.rajagobalan.com/${locale}/terms`,
      languages: {
        en: "https://www.rajagobalan.com/en/terms",
        ja: "https://www.rajagobalan.com/ja/terms",
      },
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  const isJa = locale === "ja";
  const copy = getLegalCopy("terms", locale);

  return (
    <DetailPageShell
      backHref={`/${locale}`}
      backLabel={isJa ? "ホーム" : "Home"}
      badge={copy.updated}
      languageHref={`/${isJa ? "en" : "ja"}/terms`}
      locale={locale}
      summary={copy.summary}
      title={copy.title}
    >
      <MarkdownArticle content={copy.body} />
    </DetailPageShell>
  );
}
