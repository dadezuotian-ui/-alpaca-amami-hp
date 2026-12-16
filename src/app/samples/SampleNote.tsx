import Link from "next/link";

// 見本サイトの一番上に出す「架空のお店です」の帯。色は各サイトから渡す
// 戻り先はトップの見本欄（/#samples）。文言も「見本の一覧へ戻る」（2026-12-12）
export default function SampleNote({
  bg,
  fg,
  font,
}: {
  bg: string;
  fg: string;
  font?: string;
}) {
  return (
    <div
      className="smp-note"
      style={{
        background: bg,
        color: fg,
        fontFamily: font,
        fontSize: 12,
        letterSpacing: "0.08em",
        lineHeight: 1.6,
        padding: "8px 16px",
        textAlign: "center",
        position: "relative",
        zIndex: 60,
      }}
    >
      <style>{`.smp-note{text-wrap:balance}.smp-note__sp{display:none}@media (max-width:640px){.smp-note{text-wrap:wrap;font-size:11px!important;letter-spacing:0.02em!important;padding:7px 12px!important}.smp-note__pc{display:none}.smp-note__sp{display:inline}}`}</style>
      <span className="smp-note__pc">
        このサイトは ALPACA が作ったホームページのデザイン見本です。店名・事業所名・住所・電話番号・文章はすべて架空で、写真はAIで生成しています。実際の制作では、お客様にご用意いただいた写真を加工・調整して使います。
      </span>
      <span className="smp-note__sp">ALPACA が作ったデザイン見本です。店名・住所・電話番号・文章は架空で、写真はAIで生成しています（実際の制作では<span style={{ whiteSpace: "nowrap" }}>お客様</span>の写真を使います）。</span>
      <Link href="/#samples" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 3, whiteSpace: "nowrap", display: "inline-block", padding: "13px 4px", margin: "-13px 0 -13px 4px" }}>
        見本の一覧へ戻る
      </Link>
    </div>
  );
}
