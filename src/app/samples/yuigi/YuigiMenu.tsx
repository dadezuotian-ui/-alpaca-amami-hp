"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type NavLink = { href: string; ja: string; en: string };

// スマホの時だけ出るメニュー（PC は上の帯に文字で並ぶ）
// 上の帯は付いてくる時に backdrop-filter を使うので、帯の中に fixed の箱を置くと帯の中に閉じ込められる。
// そのため、開いた中身はページの外枠（.yg）に出して表示する
export default function YuigiMenu({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const [root, setRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setRoot(document.querySelector<HTMLElement>(".yg"));
  }, []);

  useEffect(() => {
    // html ではなく body で止める（isago と同じ。html を止めると body が別のスクロール枠になり、閉じた時にページの頭へ戻る）
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        className="yg-mbtn"
        aria-expanded={open}
        aria-controls="yg-menu"
        onClick={() => setOpen(true)}
      >
        <i aria-hidden="true">
          <b />
          <b />
        </i>
        メニュー
      </button>
      {root &&
        createPortal(
          <div id="yg-menu" className={`yg-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
            <div className="yg-menu__top">
              <span className="yg-logo">
                <span className="yg-logo__mark" aria-hidden="true" />
                <span>結木工務店</span>
              </span>
              <button type="button" className="yg-menu__close" onClick={close} tabIndex={open ? 0 : -1}>
                閉じる
              </button>
            </div>
            <nav aria-label="ページ内の案内（メニュー）">
              <ul>
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} onClick={close} tabIndex={open ? 0 : -1}>
                      <span>{l.ja}</span>
                      <small>{l.en}</small>
                    </a>
                  </li>
                ))}
              </ul>
              <a className="yg-menu__tel" href="tel:0997000000" onClick={close} tabIndex={open ? 0 : -1}>
                <small>電話で相談する</small>
                0997-00-0000
              </a>
              <p className="yg-menu__hours">受付 8:00〜17:00（日曜休み）</p>
            </nav>
          </div>,
          root,
        )}
    </>
  );
}
