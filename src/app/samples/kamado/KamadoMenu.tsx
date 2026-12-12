"use client";

import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "#concept", ja: "店の考え", en: "Concept" },
  { href: "#menu", ja: "品書き", en: "Menu" },
  { href: "#shochu", ja: "黒糖焼酎", en: "Shochu" },
  { href: "#room", ja: "店内", en: "Interior" },
  { href: "#news", ja: "お知らせ", en: "News" },
  { href: "#access", ja: "ご案内", en: "Access" },
];

// 付いてくるボタンがこの上に来たら、ボタンを引っこめる（値段や本文を隠さないため・12/12 総点検）
// 右上の「案内」は品書き・お知らせ・ご案内の表だけ、右下の電話ボタンは見出しと本文も避ける
const CLEAR_TOP = ".km-list, .km-news ul, .km-foot dl";
const CLEAR_FAB =
  CLEAR_TOP +
  ", .km-title, .km-concept__lead, .km-concept__body p, .km-shochu__body p, .km-room__head > p, .km-dish p, .km-foot__note";

function overlaps(btn: HTMLElement | null, els: HTMLElement[]) {
  if (!btn) return false;
  const b = btn.getBoundingClientRect();
  return els.some((el) => {
    const r = el.getBoundingClientRect();
    // 出し入れで少し動くので、12px の余裕を見る
    return r.top < b.bottom + 12 && r.bottom > b.top - 12 && r.left < b.right && r.right > b.left;
  });
}

// 一番上を過ぎたら右上に出る「案内」。開くと全画面の案内
export default function KamadoMenu() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const [btnAway, setBtnAway] = useState(false);
  const [fabAway, setFabAway] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const fabRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".km-hero");
    const clearTop = Array.from(document.querySelectorAll<HTMLElement>(CLEAR_TOP));
    const clearFab = Array.from(document.querySelectorAll<HTMLElement>(CLEAR_FAB));
    const onScroll = () => {
      setBtnAway(overlaps(btnRef.current, clearTop));
      setFabAway(overlaps(fabRef.current, clearFab));
      const limit = hero ? hero.offsetTop + hero.offsetHeight * 0.5 : 600;
      setShown(window.scrollY > limit);
      setAtTop(window.scrollY < 48);
      // 下の「電話で予約する」が見える所では、付いてくる電話ボタンを引っこめる
      setNearEnd(window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 900);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className={`km-mbtn ${shown || open ? "is-shown" : ""} ${open ? "is-open" : ""} ${atTop && !open ? "is-top" : ""} ${btnAway && !open ? "is-away" : ""}`}
        aria-expanded={open}
        aria-controls="km-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span>{open ? "閉じる" : "案内"}</span>
        <i aria-hidden="true">
          <b />
          <b />
        </i>
      </button>
      {/* 開け閉めをフェードに（hidden だと移り変わりが出ない）。閉じている間は visibility で隠して押せなくする */}
      <div id="km-menu" className={`km-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="ページ内の案内">
          <p className="km-menu__logo" aria-hidden="true">
            <small>島の食堂</small>かまど
          </p>
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  <span className="km-menu__ja">{l.ja}</span>
                  <span className="km-menu__en" aria-hidden="true">
                    {l.en}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a className="km-btn km-btn--line" href="tel:0997000000" onClick={() => setOpen(false)}>
            ご予約 0997-00-0000
          </a>
        </nav>
      </div>
      {/* スマホだけ：一番上を過ぎたら右下に付いてくる電話ボタン */}
      <a
        ref={fabRef}
        className={`km-telfab ${shown && !open && !nearEnd && !fabAway ? "is-shown" : ""}`} href="tel:0997000000" aria-label="電話で予約する（0997-00-0000）">
        電話で予約
      </a>
    </>
  );
}
