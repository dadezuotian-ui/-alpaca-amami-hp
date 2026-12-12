import Link from "next/link";
import type { ReactNode } from "react";
import "@/components/award/aw.css";
import "./legal.css";
import { JP_FONTS_HREF } from "@/components/award/fonts";
import { jp } from "@/components/award/jp";
import AwHeader from "@/components/award/AwHeader";
import AwFoot from "@/components/award/AwFoot";

/**
 * 法務ページ（プライバシーポリシー・利用規約・特定商取引法に基づく表記）の共通の枠。
 * トップと同じ見た目（生成り・墨・朱・明朝と罫線）、同じヘッダーと足もとを使う（2026-12-12）
 */
export default function LegalShell({ title, dates, children }: { title: string; dates: string[]; children: ReactNode }) {
  return (
    <div className="aw aw-jpf lg">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={JP_FONTS_HREF} precedence="default" />
      <a href="#lg-body" className="aw-skip">
        本文へ
      </a>
      <AwHeader base="/" />
      <article className="aw-wrap lg__in">
        <header className="lg__head">
          <h1 className="lg__t">{jp(title)}</h1>
          <p className="lg__dates">
            {dates.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </p>
        </header>
        <div className="lg__body" id="lg-body">
          {children}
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

/** 見出しつきの1節 */
export function Sec({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="lg-sec">
      <h2 className="lg-sec__t">{jp(title)}</h2>
      <div className="lg-sec__b">{children}</div>
    </section>
  );
}

/** 段落。長い文は文節ごとの固まりにせず、ブラウザの折り返し（legal.css の text-wrap: pretty）に任せる */
export function P({ children, className }: { children: string; className?: string }) {
  return <p className={className}>{children}</p>;
}

/** 点の箇条書き */
export function Ul({ items }: { items: ReactNode[] }) {
  return (
    <ul className="lg-ul">
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ul>
  );
}

/** 番号つきの箇条書き */
export function Ol({ items }: { items: ReactNode[] }) {
  return (
    <ol className="lg-ol">
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ol>
  );
}
