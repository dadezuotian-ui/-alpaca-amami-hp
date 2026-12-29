"use client";

import { useEffect, useState } from "react";

// 見本サイトの電話番号は架空なので、電話ボタンを押しても発信させず、ひと言だけ出す（見本サイト共通）。
// ALPACA 本体の電話リンクには効かない（この部品は samples の layout にだけ置き、離れると解除される）。
export default function TelGuard() {
  // ready になる前（読み込み途中）は、電話リンクを押せなくしておく
  const [ready, setReady] = useState(false);
  // 0 は非表示。押すたびに数を増やして、表示の時間を数え直す
  const [hit, setHit] = useState(0);

  useEffect(() => {
    const stop = (e: Event) => {
      if (!(e.target instanceof Element) || !e.target.closest('a[href^="tel:"]')) return;
      // 既定の動き（発信・新しいタブ・長押しメニュー）だけを止める。メニューを閉じる等の処理はそのまま動く
      e.preventDefault();
      setHit((n) => n + 1);
    };
    const types = ["click", "auxclick", "contextmenu"];
    types.forEach((t) => window.addEventListener(t, stop, true));
    setReady(true);
    return () => types.forEach((t) => window.removeEventListener(t, stop, true));
  }, []);

  useEffect(() => {
    if (!hit) return;
    const t = window.setTimeout(() => setHit(0), 3600);
    return () => window.clearTimeout(t);
  }, [hit]);

  return (
    <>
      <style>{`a[href^=tel]{-webkit-touch-callout:none${ready ? "" : ";pointer-events:none"}}`}</style>
      <div
        role="status"
        style={{
          position: "fixed",
          left: 16,
          right: 16,
          bottom: "calc(env(safe-area-inset-bottom, 0px) + 88px)",
          zIndex: 1000,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        {hit > 0 && (
          <p
            style={{
              margin: 0,
              padding: "12px 18px",
              borderRadius: 8,
              background: "rgba(24, 24, 24, 0.94)",
              color: "#fff",
              boxShadow: "0 10px 30px -12px rgba(0, 0, 0, 0.5)",
              fontFamily: "system-ui, sans-serif",
              fontSize: 13,
              lineHeight: 1.7,
              letterSpacing: "0.04em",
              textAlign: "center",
            }}
          >
            <span style={{ display: "inline-block" }}>こちらは見本サイトのため、</span>
            <span style={{ display: "inline-block" }}>電話はつながりません。</span>
          </p>
        )}
      </div>
    </>
  );
}
