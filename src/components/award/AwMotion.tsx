"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { bindLenisToMenu } from "./menuLock";

/**
 * トップの動きをまとめて付ける。
 * prefers-reduced-motion の人には何もしない。CSS は動かない時の最後の形が既定。
 */
export default function AwMotion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    if (reduced) {
      root.classList.remove("aw-anim");
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    // 動きの仕組みが起きた印（page.tsx の安全装置が、これが無い時だけ隠した形を解く）
    root.classList.add("aw-js-ok");

    // なめらかなスクロール（ページ内リンクはヘッダーの高さ分ずらして止める）
    const lenis = new Lenis({ duration: 1.1, easing: (t: number) => 1 - Math.pow(1 - t, 4), anchors: { offset: -72 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // 目次を開いている間は止める（裏のページがホイールで動かないように）
    const unbindMenu = bindLenisToMenu(lenis);

    const ctx = gsap.context(() => {
      const q = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);
      const ease = "expo.out";

      // 1. 一番上: 小さな札 → 大見出しを1行ずつ下から → 一行・ボタン・画面
      // CSS（html.aw-anim）で隠した最初の形と同じ値を from に書く。終わったら CSS の最後の形に戻る
      const tl = gsap.timeline({ defaults: { ease } });
      const meta = q('[data-hero="meta"]');
      const chunks = q('[data-hero="chunk"]');
      const leads = q('[data-hero="lead"]');
      if (meta.length) tl.fromTo(meta, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.1);
      if (chunks.length) tl.fromTo(chunks, { yPercent: 112, y: 0 }, { yPercent: 0, duration: 1.3, stagger: 0.12 }, 0.15);
      if (leads.length) tl.fromTo(leads, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, 0.7);

      // 2. 見出しや本文: 画面に入ったら下から
      q("[data-rise]").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 1.1,
          ease,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // 3. 罫線: 左から引く
      q("[data-line]").forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      // 3b. 手書きの英語見出し: 画面に入ったら書き始める
      q("[data-hand]").forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => el.classList.add("is-in") });
      });

      // 3c. 黒い帯の社長の言葉: 画面の真ん中に来た1つだけ明るくする
      q("[data-voice]").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 62%",
          end: "bottom 38%",
          toggleClass: { targets: el, className: "is-on" },
        });
      });

      // 4. 足もとの屋号: 下からせり上がる
      const word = document.querySelector("[data-word]");
      if (word) {
        gsap.from(word, {
          yPercent: 70,
          duration: 1.6,
          ease,
          scrollTrigger: { trigger: word, start: "top 95%", once: true },
        });
      }

      // 5. ロゴの A: 下の罫線の向こうからせり上がって、線の上に立つ
      const mark = document.querySelector("[data-mark]");
      if (mark) {
        gsap.from(mark, {
          yPercent: 40,
          duration: 1.8,
          ease,
          scrollTrigger: { trigger: mark, start: "top 80%", once: true },
        });
      }
    });

    // 字の読み込みで高さが変わったら測り直す
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      unbindMenu();
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
