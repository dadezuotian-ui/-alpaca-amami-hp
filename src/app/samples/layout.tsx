import type { Metadata } from "next";
import PhraseWrap from "./PhraseWrap";
import TelGuard from "./TelGuard";

// 見本サイト（架空のお店）。検索に出さない
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function SamplesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* 見本サイトは各ページが Google Fonts を読む。全ページ共通の layout から移した接続の先読み */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <PhraseWrap />
      {children}
      <TelGuard />
    </>
  );
}
