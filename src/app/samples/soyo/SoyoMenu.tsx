"use client";

import { useEffect, useState } from "react";

type NavLink = { href: string; ja: string; en: string };

// スマホの時だけ出るメニュー（PC は上の帯に文字で並ぶ）
export default function SoyoMenu({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(56);

  useEffect(() => {
    // html ではなく body で止める（isago と同じ）。全体の body に overflow-x:hidden があるため、
    // html を止めると body が別のスクロール枠になり、上の帯が画面外へ飛び、閉じた時にページの頭へ戻る（12/12 総点検）
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="ng-mbtn"
        aria-expanded={open}
        aria-controls="ng-menu"
        onClick={() => {
          // 上の帯の下端から開く（一番上では「見本」の帯の分だけ下がる）
          const bar = document.querySelector(".ng-bar");
          if (bar) setTop(Math.max(0, Math.round(bar.getBoundingClientRect().bottom)));
          setOpen((v) => !v);
        }}
      >
        <span>{open ? "閉じる" : "メニュー"}</span>
        <i aria-hidden="true" className={open ? "is-x" : ""}>
          <b />
          <b />
        </i>
      </button>
      {/* hidden を使うと開け閉めのフェードが出ないので、visibility と opacity で切り替える（CSS 側） */}
      <div id="ng-menu" className={`ng-menu ${open ? "is-open" : ""}`} aria-hidden={!open} style={{ top }}>
        <nav aria-label="ページ内の案内（メニュー）">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                  <span className="ng-menu__ja">{l.ja}</span>
                  <span className="ng-menu__en">{l.en}</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="ng-pill ng-pill--dark" href="tel:0997000000" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            電話で予約する <span aria-hidden="true">→</span>
          </a>
        </nav>
      </div>
    </>
  );
}
