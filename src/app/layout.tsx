import type { Metadata, Viewport } from "next";
import "./globals.css";
import ScrollResetOnReload from "@/components/ScrollResetOnReload";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE } from "@/lib/site";

// 書体はブラウザが Google Fonts から読む（next/font だとビルドの時に取りに行き、Vercel で時間切れが続いて本番の書き出しが落ちた・2026-10-06）。
// 全ページ共通では読まない。使うページ（トップ・法務ページ・/samples/*）が自分の link で読む
const siteName = "ALPACA";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE.url; // プレビューの時だけ書き出し時に差し替える
// 共有リンクの画像は全ページ共通で /og.jpg（app/opengraph-image.tsx は 2026-12-12 に外した。あると下層ページだけ別の画像になる）
const ogImage = "/og.jpg";

// スマホのブラウザが自動でダークモードにして色を反転させないよう「明るい表示だけ」と伝える（2026-12-13 くろとの見本が黒く反転して見えた）
export const viewport: Viewport = {
  colorScheme: "only light",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE.title,
    template: "%s | ALPACA",
  },
  description: SITE.description,
  keywords: ["IT顧問", "業務ツール", "業務の自動化", "業務システム", "管理画面", "奄美大島", "奄美", "鹿児島"],
  authors: [{ name: "ALPACA（作田 大地）" }],
  creator: "ALPACA",
  publisher: "ALPACA",
  formatDetection: {
    telephone: false,
    email: false,
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "/",
    siteName,
    title: SITE.title,
    description: SITE.description,
    images: [{ url: ogImage, width: 1200, height: 630, alt: SITE.ogAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [ogImage],
  },
  // 正規URL（canonical）はここに置かない。置くと全ページがトップを指し、法務ページが検索に登録されなくなる。各ページが自分の URL を指定する
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// JSON-LD 構造化データ。料金の正は facts/business.md（2026-12-15 の3プラン・すべて税別）
const yen = (price: string, extra: Record<string, unknown> = {}) => ({
  "@type": "UnitPriceSpecification",
  price,
  priceCurrency: "JPY",
  valueAddedTaxIncluded: false,
  ...extra,
});
const monthly = { unitText: "月", billingDuration: "P1M" };
const offer = (name: string, description: string, priceSpecification: Record<string, unknown>) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description },
  priceSpecification,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "ALPACA",
  alternateName: "アルパカ",
  description: SITE.description,
  url: siteUrl,
  logo: `${siteUrl}/images/top/logo-mark-lg.webp`,
  image: `${siteUrl}/og.jpg`,
  telephone: SITE.contact.tel,
  email: SITE.contact.email,
  address: {
    "@type": "PostalAddress",
    addressRegion: "鹿児島県",
    addressLocality: "奄美市",
    addressCountry: "JP",
  },
  areaServed: [
    { "@type": "Place", name: "奄美大島" },
    { "@type": "Place", name: "鹿児島県" },
  ],
  founder: {
    "@type": "Person",
    name: "作田 大地",
  },
  knowsAbout: ["業務ツールの制作", "業務の自動化", "AIの活用相談", "ホームページ制作"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "サービス一覧",
    itemListElement: [
      offer("Smallプラン", "目安1〜3名ほど（個人店・家族経営・1店舗）。日々のIT・AIの相談、ホームページや予約画面の更新、今お使いのツールを使った簡単な自動化、月1テーマずつの小さな改善、作ったツールのシステム維持。月1回の対面（またはオンライン）とチャット。最低契約期間なし。サーバー代やAIの利用料などの外部サービス費用は別途実費をご負担いただきます。", yen("30000", monthly)),
      offer("Teamプラン", "目安4〜10名ほど（小規模の法人・複数のスタッフで使う会社）。Smallプランの内容に加えて、専用ツールの制作や自動化（毎月1テーマずつ）、スタッフごとのアカウント・権限分けと入力ミスの防止、今お使いのソフトや複数のツールの連携、現場で使い続けてもらうためのフォロー。月1〜2回の対面（またはオンライン）とチャット。最低契約期間なし。サーバー代やAIの利用料などの外部サービス費用は別途実費をご負担いただきます。", yen("70000", monthly)),
      offer("Companyプラン", "目安11名以上（法人向け・複数の拠点・会社全体に関わる業務）。Teamプランの内容に加えて、会社全体の業務の見直し、止まると仕事に大きく響く仕組みの運用、優先対応。月2回の対面とチャット。最低契約期間なし。サーバー代やAIの利用料などの外部サービス費用は別途実費をご負担いただきます。", yen("150000", { ...monthly, minPrice: "150000" })),
      offer("単発メニュー（定型）", "顧問契約なしでも1つから依頼できる定型の単機能メニュー（Googleマップの集客整備、LINE公式アカウント初期構築、1ページ紹介サイト、求人1ページ、多言語案内ページ、原価・利益計算ツール、標準型のLINE予約・注文フォーム）。", yen("70000")),
      offer("システム維持（Small向け）", "サーバー・データの管理をALPACAに任せる場合の稼働維持（稼働維持・定期バックアップの維持・ALPACA側の不具合で止まった時の復旧）。自社で管理できる場合は不要。外部サービス費用は別途実費。", yen("15000", monthly)),
      offer("システム維持（Team向け）", "サーバー・データの管理をALPACAに任せる場合の稼働維持（稼働維持・定期バックアップの維持・ALPACA側の不具合で止まった時の復旧）。自社で管理できる場合は不要。外部サービス費用は別途実費。", yen("30000", monthly)),
      offer("システム維持（Company向け）", "サーバー・データの管理をALPACAに任せる場合の稼働維持（稼働維持・定期バックアップの維持・ALPACA側の不具合で止まった時の復旧）。自社で管理できる場合は不要。外部サービス費用は別途実費。", yen("50000", { ...monthly, minPrice: "50000" })),
      offer("ツール制作（単発）", "顧問契約なしでも、業務に合わせたツールを制作します。納品時から自社で管理できます。", yen("250000", { minPrice: "250000" })),
      offer("ホームページ制作（単発）", "顧問契約なしでも、ホームページを制作します。納品時から自社で管理できます。", yen("250000", { minPrice: "250000" })),
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <meta name="format-detection" content="telephone=no, email=no, address=no" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`font-sans antialiased text-[var(--color-dark-base)] bg-[var(--color-white)] overflow-x-hidden`}
      >
        <SmoothScroll>
          <ScrollResetOnReload />
          <main id="main">{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
