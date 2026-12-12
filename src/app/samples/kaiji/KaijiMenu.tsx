"use client";

import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "#menu", en: "MENU", ja: "メニューと料金" },
  { href: "#sea", en: "SEA", ja: "潜れる海" },
  { href: "#day", en: "A DAY", ja: "1日の流れ" },
  { href: "#safety", en: "SAFETY", ja: "安全のこと" },
  { href: "#access", en: "ACCESS", ja: "ご案内・予約" },
];

// 付いてくるボタンがこの上に来たら、ボタンを引っこめる（値段や本文を隠さないため・12/12 総点検）
// 右上のメニューは料金のカードと案内の表だけ、右下の電話ボタンは見出しと本文も避ける
const CLEAR_TOP = ".kj-mcard__body, .kj-foot__info dl";
const CLEAR_FAB =
  CLEAR_TOP +
  ", .kj-label, .kj-news ul, .kj-poem, .kj-menu__note, .kj-sea__lead, .kj-sea__item figcaption, .kj-day__flow, .kj-block__ja, .kj-safe__list li";

function overlaps(btn: HTMLElement | null, els: HTMLElement[]) {
  if (!btn) return false;
  const b = btn.getBoundingClientRect();
  return els.some((el) => {
    const r = el.getBoundingClientRect();
    // 出し入れで少し動くので、12px の余裕を見る
    return r.top < b.bottom + 12 && r.bottom > b.top - 12 && r.left < b.right && r.right > b.left;
  });
}

// 上の案内が画面から消えたら、右上に出る小さなメニュー
export default function KaijiMenu() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);
  const [btnAway, setBtnAway] = useState(false);
  const [fabAway, setFabAway] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const fabRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const clearTop = Array.from(document.querySelectorAll<HTMLElement>(CLEAR_TOP));
    const clearFab = Array.from(document.querySelectorAll<HTMLElement>(CLEAR_FAB));
    const onScroll = () => {
      setBtnAway(overlaps(btnRef.current, clearTop));
      setFabAway(overlaps(fabRef.current, clearFab));
      setShown(window.scrollY > 420);
      // 下の「電話で予約する」が見える所では、付いてくる電話ボタンを引っこめる
      setNearEnd(window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 640);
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
        className={`kj-mbtn ${shown || open ? "is-shown" : ""} ${open ? "is-open" : ""} ${btnAway && !open ? "is-away" : ""}`}
        aria-expanded={open}
        aria-controls="kj-mpanel"
        aria-label={open ? "メニューを閉じる" : "メニューを開く"}
        onClick={() => setOpen((v) => !v)}
      >
        <b />
        <b />
      </button>
      {/* 開け閉めを 0.3 秒のフェードに（hidden だと移り変わりが出ない）。閉じている間は visibility で隠して押せなくする */}
      <div id="kj-mpanel" className={`kj-mpanel ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="メニュー">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  <span className="kj-mpanel__ja">{l.ja}</span>
                  <span className="kj-mpanel__en" aria-hidden="true">
                    {l.en}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a className="kj-call" href="tel:0997000000" onClick={() => setOpen(false)}>
            電話で予約する <span aria-hidden="true">→</span>
          </a>
        </nav>
      </div>
      {/* スマホだけ：一番上を過ぎたら右下に付いてくる電話ボタン */}
      <a
        ref={fabRef}
        className={`kj-telfab ${shown && !open && !nearEnd && !fabAway ? "is-shown" : ""}`}
        href="tel:0997000000" aria-label="電話で予約する（0997-00-0000）">
        電話で予約
      </a>
    </>
  );
}
