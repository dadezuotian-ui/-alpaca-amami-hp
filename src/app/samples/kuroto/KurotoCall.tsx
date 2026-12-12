"use client";

import { useEffect, useState } from "react";

// スマホで画面の下に付いてくる「お取り置きの電話」。
// 読み進めている間（下へスクロール中）は引っこめ、上へ戻した時だけ出す。
// 一番上のパンの所と、電話番号が見えている「お店」「下」の所では出さない。本文や営業案内に重ねないため
export default function KurotoCall() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const targets = [".kt-hero", "#shop", ".kt-foot"]
      .map((s) => document.querySelector(s))
      .filter((el): el is Element => !!el);
    const seen = new Set<Element>();
    let up = false;
    let lastY = window.scrollY;
    const update = () => setOn(up && seen.size === 0);

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      update();
    });
    targets.forEach((t) => io.observe(t));

    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 8) return;
      up = y < lastY;
      lastY = y;
      update();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <a
      className={`kt-call ${on ? "is-on" : ""}`}
      href="tel:0997000000"
      aria-hidden={!on}
      tabIndex={on ? undefined : -1}
    >
      <span>お取り置きの電話</span>
      <b>0997-00-0000</b>
    </a>
  );
}
