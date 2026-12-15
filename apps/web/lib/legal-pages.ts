/**
 * Privacy and terms text for www.rajagobalan.com.
 * DRAFT written 15 Dec 2026 for Raj's review and approval. The Japanese text
 * is a translation of the English and needs a native check.
 */
export type LegalPageKey = "privacy" | "terms";

interface LegalCopy {
  title: string;
  summary: string;
  updated: string;
  body: string;
}

const UPDATED_EN = "Last updated: 15 December 2026";
const UPDATED_JA = "最終更新日：2026年12月15日";

const privacyEn = `
## Who runs this site

www.rajagobalan.com is the personal website of Rajkumar Rajagobalan. Questions about this notice or your data: [raj@innuir.com](mailto:raj@innuir.com).

## What this site collects

- **Server logs.** When you open a page, the hosting provider (Google Firebase Hosting and Google Cloud Run) records technical details such as your IP address, browser type, the page requested and the time. These logs are used to run and secure the site and are kept for the periods Google sets.
- **Your settings in your browser.** The light or dark display choice is saved in your own browser's local storage. It is not sent to us.
- **Messages you send.** If you email us, we keep the email to reply to you.

The site does not use advertising cookies, analytics trackers or social-media tracking pixels, and it does not sell or rent personal data.

## Separate apps

The AI Leadership Diary (/diary), 100 Days (/100days), Healthy (/healthy), the book Using AI Well (/using-ai-well) and Atlas (atlas.rajagobalan.com) are separate applications. Those that ask you to sign in handle your sign-in and the data you enter under their own terms, and the book has its own [privacy note](/using-ai-well/privacy).

## Where data is processed

The site runs on Google Cloud in the United States. By using the site, you understand that technical data may be processed there.

## Your choices and rights

You can ask to see, correct or delete personal data we hold about you by writing to [raj@innuir.com](mailto:raj@innuir.com). We handle personal data in line with the laws that apply to us, including Singapore's Personal Data Protection Act and Japan's Act on the Protection of Personal Information.

## Changes

If this notice changes, the new version will be posted on this page with a new date.
`;

const privacyJa = `
## 運営者

www.rajagobalan.com は Rajkumar Rajagobalan の個人ウェブサイトです。本ポリシーや個人情報に関するお問い合わせは [raj@innuir.com](mailto:raj@innuir.com) までご連絡ください。

## 取得する情報

- **サーバーログ**：ページを表示すると、ホスティング事業者（Google Firebase Hosting および Google Cloud Run）が IP アドレス、ブラウザの種類、表示したページ、日時などの技術情報を記録します。これらはサイトの運営と安全確保のために使われ、Google が定める期間保存されます。
- **ブラウザ内の設定**：ライトモード／ダークモードの選択は、お使いのブラウザのローカルストレージに保存され、当方には送信されません。
- **お送りいただいたメッセージ**：メールでご連絡いただいた場合、返信のためにそのメールを保管します。

本サイトは広告用 Cookie、アクセス解析ツール、ソーシャルメディアのトラッキングピクセルを使用しておらず、個人情報を販売・貸与することはありません。

## 個別のアプリ

AI Leadership Diary（/diary）、100 Days（/100days）、Healthy（/healthy）、書籍『Using AI Well』（/using-ai-well）、Atlas（atlas.rajagobalan.com）は独立したアプリです。サインインが必要なアプリでは、サインイン情報と入力データをそれぞれの規約に基づいて取り扱います。書籍には独自の[プライバシーに関する説明](/using-ai-well/privacy)があります。

## 情報の処理場所

本サイトは米国の Google Cloud 上で運用されています。本サイトの利用により、技術情報が米国で処理される場合があることをご了承ください。

## お客様の選択と権利

当方が保有するお客様の個人情報の開示、訂正、削除は [raj@innuir.com](mailto:raj@innuir.com) までご請求ください。個人情報は、シンガポールの個人情報保護法（PDPA）および日本の個人情報の保護に関する法律など、適用される法令に従って取り扱います。

## 改定

本ポリシーを改定する場合は、新しい日付とともに本ページに掲載します。
`;

const termsEn = `
## About these terms

These terms apply to your use of www.rajagobalan.com. By using the site you accept them. Separate apps linked from the site (the AI Leadership Diary, 100 Days, Healthy, the book Using AI Well and Atlas) may have their own terms, which apply to those apps.

## Content and ownership

Unless stated otherwise, the text, images and materials on this site are © Rajkumar Rajagobalan. You may read, share links to and quote short passages with attribution. Please ask before republishing larger parts. Third-party images are used under their own licences, which are credited on the page.

## Not professional advice

Articles, frameworks and tools on this site share personal views and experience. They are general information, not legal, financial, medical or other professional advice, and using them does not create a client relationship.

## Apps and tools

Apps and interactive tools are provided as they are, without guarantees that they will be available, error-free or fit a particular purpose. Do not enter confidential or sensitive information into demos.

## Fair use of the site

Please do not try to break into, overload or disrupt the site, or use it for anything unlawful. Reasonable automated access by search engines is welcome; see robots.txt.

## Links to other sites

Links to other websites are provided for convenience. We are not responsible for their content or practices.

## Limitation of liability

To the extent the law allows, we are not liable for any loss arising from use of this site or reliance on its content.

## Governing law

These terms are governed by the laws of Singapore.

## Changes and contact

These terms may be updated; the current version is always on this page. Questions: [raj@innuir.com](mailto:raj@innuir.com).
`;

const termsJa = `
## 本規約について

本規約は www.rajagobalan.com のご利用に適用されます。本サイトをご利用いただくことで、本規約に同意したものとみなします。本サイトからリンクされている個別のアプリ（AI Leadership Diary、100 Days、Healthy、書籍『Using AI Well』、Atlas）には、それぞれ独自の規約が適用される場合があります。

## コンテンツと権利

特に記載がない限り、本サイトの文章、画像、資料の著作権は Rajkumar Rajagobalan に帰属します。閲覧、リンクの共有、出典を明記したうえでの短い引用は自由に行っていただけます。まとまった分量を転載する場合は事前にご相談ください。第三者の画像は各ライセンスに基づいて使用しており、該当ページにクレジットを記載しています。

## 専門的助言ではありません

本サイトの記事、フレームワーク、ツールは個人の見解と経験を共有するものです。一般的な情報であり、法律、財務、医療その他の専門的な助言ではなく、ご利用によって顧客関係が生じるものではありません。

## アプリとツール

アプリおよびインタラクティブなツールは現状のまま提供され、常に利用できること、誤りがないこと、特定の目的に適合することを保証するものではありません。デモには機密情報や個人に関わる重要な情報を入力しないでください。

## 適切なご利用

本サイトへの不正アクセス、過度な負荷、運営の妨害、違法な目的での利用はご遠慮ください。検索エンジンによる適切な自動アクセスは歓迎します（robots.txt をご参照ください）。

## 外部サイトへのリンク

外部サイトへのリンクは利便性のために掲載しています。リンク先の内容や運営について当方は責任を負いません。

## 責任の制限

法令で認められる範囲において、本サイトの利用またはその内容への依拠によって生じた損害について、当方は責任を負いません。

## 準拠法

本規約はシンガポール法に準拠します。

## 改定とお問い合わせ

本規約は改定される場合があり、最新版は常に本ページに掲載します。お問い合わせは [raj@innuir.com](mailto:raj@innuir.com) までご連絡ください。
`;

const COPY: Record<LegalPageKey, { en: LegalCopy; ja: LegalCopy }> = {
  privacy: {
    en: {
      title: "Privacy",
      summary: "What this site collects, why, and how to reach us about your data.",
      updated: UPDATED_EN,
      body: privacyEn,
    },
    ja: {
      title: "プライバシーポリシー",
      summary: "本サイトが取得する情報、その目的、個人情報に関するお問い合わせ先。",
      updated: UPDATED_JA,
      body: privacyJa,
    },
  },
  terms: {
    en: {
      title: "Terms of use",
      summary: "The terms that apply when you use www.rajagobalan.com.",
      updated: UPDATED_EN,
      body: termsEn,
    },
    ja: {
      title: "利用規約",
      summary: "www.rajagobalan.com のご利用に適用される規約。",
      updated: UPDATED_JA,
      body: termsJa,
    },
  },
};

export function getLegalCopy(page: LegalPageKey, locale: string): LegalCopy {
  return COPY[page][locale === "ja" ? "ja" : "en"];
}
