import type { Metadata } from "next";
import { SITE } from "./site";

/**
 * 下層ページ（法務ページなど）の題名・説明・正規URL・共有カードをまとめて作る。
 * openGraph はページで指定すると全体の指定を丸ごと置き換えるので、画像もここで入れ直す。
 */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const full = `${title} | ALPACA`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ja_JP",
      siteName: "ALPACA",
      url: path,
      title: full,
      description,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE.ogAlt }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og.jpg"] },
  };
}
