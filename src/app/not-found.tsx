import type { Metadata } from "next";
import Link from "next/link";
import "@/components/award/aw.css";
import "@/components/legal/legal.css";
import { JP_FONTS_HREF } from "@/components/award/fonts";
import AwHeader from "@/components/award/AwHeader";
import AwFoot from "@/components/award/AwFoot";

/**
 * 見つからないページ（404）。見た目は法務ページと同じ枠（生成り・墨・朱・明朝と罫線）。
 * 題名は layout の「%s | ALPACA」に入る。検索に載せない印（noindex）は Next.js が 404 の時に自分で付けるので、
 * layout の robots（index, follow）はここで外す（残すと robots の meta が2つ出て食い違う）
 */
export const metadata: Metadata = {
  title: "ページが見つかりませんでした",
  robots: null,
};

export default function NotFound() {
  return (
    <div className="aw aw-jpf lg">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={JP_FONTS_HREF} precedence="default" />
      <AwHeader base="/" />
      <article className="aw-wrap lg__in">
        <header className="lg__head">
          <p className="lg__dates" aria-hidden="true">
            404
          </p>
          <h1 className="lg__t">ページが見つかりませんでした。</h1>
        </header>
        <div className="lg__body">
          <p>URLが変わったか、ページがなくなった可能性があります。</p>
        </div>
        <p className="lg__back">
          <Link href="/" className="aw-link">
            トップページへ戻る
          </Link>
        </p>
      </article>
      <AwFoot />
    </div>
  );
}
