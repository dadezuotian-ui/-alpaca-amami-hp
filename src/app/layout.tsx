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

// JSON-LD 構造化データ。料金の正は facts/business.md（2026-12-11 新設計・すべて税別）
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
      offer("まずはお試し（1か月・初回のみ）", "1か月で終わる課題を1つ選び、まず1つ、実際に作って試せます。", yen("50000")),
      offer("改善プラン", "月2回の対面とチャットで、ツールや自動化を作ったり、大きく直したりします。最低契約期間なし。", yen("150000", monthly)),
      offer("相談・保守プラン", "月1回の対面（またはオンライン）とチャットで、作ったツールやホームページの保守と小さな修正、AIやソフトの相談に対応します。最低契約期間なし。", yen("50000", monthly)),
      offer("サーバー維持・保守のみ", "お試しや単発で作ったツールを、そのまま使い続けたい時の料金です。AIの利用料などの実費は別にかかります。", yen("10000", monthly)),
      offer("ツール制作（単発）", "業務に合わせたツールを1つから制作します。", yen("150000", { minPrice: "150000" })),
      offer("ホームページ制作（単発）", "ホームページの制作。", yen("250000", { minPrice: "250000" })),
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
