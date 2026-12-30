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

// JSON-LD 構造化データ。2026-12-30 から金額は載せず、個別お見積もり（初回のご相談・お見積もりは無料）に統一
const offer = (name: string, description: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description },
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
      offer("業務ツール・自動化", "紙とExcelと手作業で続けてきた仕事を、御社のやり方に合わせたツールにします。単発の制作でも、月々の伴走でも承ります。ご要望とご予算をうかがい、作業の前に必ずお見積もりをご提示します。初回のご相談・お見積もりは無料です。"),
      offer("IT顧問・AI相談", "専用ツールの制作や自動化、ホームページの更新、AIやソフトのご相談、パソコンやWi-Fiの不調確認まで、ITのことを月々の定額でまとめてお任せいただけます。業務の範囲や規模に応じてお見積もりします。最低契約期間も解約金もありません。サーバー代やAIの利用料などの外部サービス費用は別途実費をご負担いただきます。"),
      offer("ホームページ制作", "顧問契約なしでも単発でお受けします。載せる内容とご予算に合わせてお見積もりします。"),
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
