"use client";

import { useRef, useState } from "react";
import { jp } from "./jp";

/**
 * Our Services: 3つの仕事をタブで切り替える（10/4 Q8① の形）。
 * 2026-12-13: 中身を 12/11 の新プランへ。01 業務ツール・自動化（最初に開く）／02 IT顧問・AI相談／03 ホームページ制作
 * 中身は「何をするか・こんな時に・内容（またはプランと料金）・進め方」。
 */

export type Price = { k: string; v: string; tax?: boolean; note?: string };
export type Plan = { name: string; meta: string; price: string; tax?: boolean; extra?: string; d: string };

export type Service = {
  id: "tools" | "komon" | "web";
  /** タブの名前。「|」の所でだけ折り返す（スマホで「自｜動化」のように切れないように） */
  tab: string;
  /** 名前の上に置く手書きの英語 */
  en?: string;
  name: string;
  /** 名前の字数（英数字は半分で数える）。大きい名前の字の大きさを、横に収まるように決める */
  nameEm: number;
  /** 名前の右に出す料金（1つ以上） */
  prices: Price[];
  lead: string;
  sub?: string;
  /** こんな時に（頼む場面） */
  scenes?: string[];
  /** 内容の見出し（無ければ「内容」） */
  itemsTitle?: string;
  items?: string[];
  /** IT顧問のプラン一覧 */
  plans?: Plan[];
  note?: string;
  link?: { href: string; label: string };
  flowTitle?: string;
  flow?: { t: string; d: string }[];
};

function PriceList({ prices }: { prices: Price[] }) {
  return (
    <dl className={`aw-svc__price ${prices.length > 1 ? "aw-svc__price--multi" : ""}`}>
      {prices.map((p) => (
        <div key={p.k}>
          <dt>{p.k}</dt>
          <dd>
            {p.v}
            {(p.tax || p.note) && <small>（{[p.tax ? "税別" : "", p.note ?? ""].filter(Boolean).join("・")}）</small>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function AwServices({ services }: { services: Service[] }) {
  const [cur, setCur] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const s = services[cur];

  const pick = (i: number) => {
    setCur(i);
    // 下の方で切り替えた時は、新しい中身の頭から読めるように区画の頭まで戻す
    const el = wrapRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="aw-svc" ref={wrapRef}>
      <div className="aw-svc__tabs" role="tablist" aria-label="仕事を選ぶ">
        {services.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`svc-tab-${x.id}`}
            aria-selected={i === cur}
            aria-controls={`svc-panel-${x.id}`}
            className={`aw-svc__tab ${i === cur ? "is-on" : ""}`}
            onClick={() => pick(i)}
          >
            <span className="aw-svc__tab-n">0{i + 1}</span>
            <span className="aw-svc__tab-t">
              {x.tab.split("|").map((t) => (
                <span key={t} className="aw-nb">
                  {t}
                </span>
              ))}
            </span>
          </button>
        ))}
      </div>

      <div className="aw-svc__panel" role="tabpanel" id={`svc-panel-${s.id}`} aria-labelledby={`svc-tab-${s.id}`} key={s.id}>
        <div className="aw-svc__head">
          <div className="aw-svc__title">
            {s.en && (
              <p className="aw-svc__en" aria-hidden="true">
                {s.en}
              </p>
            )}
            <h3 className="aw-svc__name" style={{ "--em": s.nameEm } as React.CSSProperties}>
              {s.name}
            </h3>
          </div>
          <PriceList prices={s.prices} />
        </div>
        <div className="aw-svc__body">
          <div className="aw-svc__txt">
            <p className="aw-svc__lead">{jp(s.lead)}</p>
            {s.sub && <p className="aw-svc__sub">{jp(s.sub)}</p>}
            {s.scenes && s.scenes.length > 0 && (
              <div className="aw-svc__scenes">
                <p className="aw-svc__k">こんな時に</p>
                <ul>
                  {s.scenes.map((x) => (
                    <li key={x}>{jp(x)}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="aw-svc__detail">
            {s.items && (
              <>
                <p className="aw-svc__k">{s.itemsTitle ?? "内容"}</p>
                <ul className="aw-svc__items">
                  {s.items.map((it) => (
                    <li key={it}>{jp(it)}</li>
                  ))}
                </ul>
              </>
            )}
            {s.plans && (
              <>
                <p className="aw-svc__k">プランと料金</p>
                <ul className="aw-svc__plans">
                  {s.plans.map((p) => (
                    <li key={p.name} className="aw-svc__plan">
                      <p className="aw-svc__plan-name">
                        {p.name}
                        <span>{p.meta}</span>
                      </p>
                      <p className="aw-svc__plan-price">
                        {p.price}
                        {p.tax && <small>（税別{p.extra ? `${p.extra}` : ""}）</small>}
                      </p>
                      <p className="aw-svc__plan-d">{jp(p.d)}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {s.note && <p className="aw-svc__note">{jp(s.note)}</p>}
            {s.link && (
              <a href={s.link.href} className="aw-link aw-svc__link">
                {s.link.label}
                <svg className="aw-arrow aw-arrow--down" viewBox="0 0 20 12" aria-hidden="true">
                  <path d="M0 6h18M13 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </a>
            )}
          </div>
        </div>
        {s.flow && s.flow.length > 0 && (
          <div className="aw-svc__flow">
            <p className="aw-svc__k">{s.flowTitle ?? "進め方"}</p>
            <ol>
              {s.flow.map((f, i) => (
                <li key={f.t}>
                  <span className="aw-svc__flow-n">{String(i + 1).padStart(2, "0")}</span>
                  <b>{f.t}</b>
                  <span className="aw-svc__flow-d">{jp(f.d)}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
