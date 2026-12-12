"use client";

import { useEffect, useState } from "react";

// スマホで右下に出る「電話で予約」ボタン（PC では CSS で出さない）
// 常に出していると本文に重なるので（12/12 総点検）、上に戻る向きにスクロールした時だけ出す。
// 一番上の写真のあたりと、予約の流れ・ページの下（電話のボタンがある所）では出さない
export default function SoyoCall() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const up = y < last - 4;
      const down = y > last + 4;
      if (up || down) last = y;
      const inView = (sel: string) => {
        const el = document.querySelector(sel);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top < vh && r.bottom > 0;
      };
      const quiet = y < vh * 0.8 || inView(".ng-flow__cta") || inView(".ng-foot") || inView(".ng-info");
      setOn((prev) => (quiet ? false : up ? true : down ? false : prev));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <a
      className={`ng-call ${on ? "is-on" : ""}`}
      href="tel:0997000000"
      aria-label="電話で予約する 0997-00-0000"
      tabIndex={on ? 0 : -1}
      aria-hidden={!on}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
      </svg>
      電話で予約
    </a>
  );
}
