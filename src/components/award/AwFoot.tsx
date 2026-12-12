/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

/** 足もと。トップは屋号を幅いっぱいに出す（word）。法務ページは出さない */
export default function AwFoot({ word = false }: { word?: boolean }) {
  return (
    <footer className={`aw-foot ${word ? "" : "aw-foot--plain"}`}>
      {word && (
        <div className="aw-wrap">
          {/* 屋号を幅いっぱいに。文字の幅は SVG の textLength で枠にぴったり合わせる */}
          <div className="aw-foot__word" aria-hidden="true">
            <svg viewBox="0 0 1000 178" data-word>
              <text x="0" y="160" textLength="1000" lengthAdjust="spacing">
                ALPACA
              </text>
            </svg>
          </div>
        </div>
      )}
      <div className="aw-wrap aw-foot__in">
        <p className="aw-foot__brand">
          <img src="/images/top/logo-mark.webp" alt="" width={240} height={204} className="aw-foot__mark" />
          <span>ALPACA</span>
        </p>
        <ul className="aw-foot__links">
          <li>
            <Link href="/privacy">プライバシーポリシー</Link>
          </li>
          <li>
            <Link href="/terms">利用規約</Link>
          </li>
          <li>
            <Link href="/tokushoho">特定商取引法に基づく表記</Link>
          </li>
        </ul>
        <p className="aw-foot__c">&copy; ALPACA</p>
      </div>
    </footer>
  );
}
