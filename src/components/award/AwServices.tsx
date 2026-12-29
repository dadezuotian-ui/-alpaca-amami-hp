"use client";

import { useRef, useState } from "react";
import { jp } from "./jp";
import { onTabKey } from "./tabKeys";

/**
 * Our Services: 3つの仕事をタブで切り替える（10/4 Q8① の形）。
 * 2026-12-13: 中身を 12/11 の新プランへ。01 業務ツール・自動化（最初に開く）／02 IT顧問・AI相談／03 ホームページ制作
 * 2026-12-15: IT顧問の料金を Smallプラン／Teamプラン／Companyプラン の3列（tiers）と、ほかの料金（plans）に分けた
 * 2026-12-16: ほかの料金を「単発メニュー（定型）／システム維持（3段階・含まれる物と含まれない物）／単発スポット（ツール・HP・大規模を並べる）」の横長の行に変えた
 * 中身は「何をするか・こんな時に・内容（またはプランと料金）・進め方」。
 */

export type Price = { k: string; v: string; tax?: boolean; note?: string };
/** 含まれる物・含まれない物の一覧 */
export type Scope = { k: string; sub?: string; off?: boolean; items: string[] };
/** ほかの料金の1行。料金が1つなら price、並べる時は prices */
export type Plan = {
  name: string;
  meta: string;
  price?: string;
  tax?: boolean;
  extra?: string;
  prices?: Price[];
  d: string;
  scope?: Scope[];
  notes?: string[];
};
/** 月額の3プラン（3列で並べる）。行の高さは3列でそろえる */
export type Tier = {
  name: string;
  /** 人数の目安 */
  size: string;
  /** どんな会社向けか */
  who: string;
  price: string;
  /** 対面の回数など */
  meet: string;
  /** 内容の見出し（「できること」「Smallプランの内容に加えて」など） */
  base: string;
  items: string[];
  d?: string;
};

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
  /** 月額の3プラン（3列） */
  tiers?: Tier[];
  /** 3プランの下に置く、進め方の考え方 */
  tiersPace?: string;
  /** 3プランの下に置く注釈 */
  tiersNote?: string;
  /** 3プランのほかの料金（単発メニュー（定型）・サーバー維持・単発） */
  plans?: Plan[];
  plansTitle?: string;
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

  // 3プランがあるタブは、「こんな時に」を右の列に置き、3プランを下に全幅で並べる
  const scenesRight = !!s.tiers && !s.items;
  const scenes =
    s.scenes && s.scenes.length > 0 ? (
      <div className="aw-svc__scenes">
        <p className="aw-svc__k">こんな時に</p>
        <ul>
          {s.scenes.map((x) => (
            <li key={x}>{jp(x)}</li>
          ))}
        </ul>
      </div>
    ) : null;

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
            aria-controls="svc-panel"
            tabIndex={i === cur ? 0 : -1}
            className={`aw-svc__tab ${i === cur ? "is-on" : ""}`}
            onClick={() => pick(i)}
            onKeyDown={(e) => onTabKey(e, i, services.length, pick)}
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

      <div className="aw-svc__panel" role="tabpanel" id="svc-panel" aria-labelledby={`svc-tab-${s.id}`} key={s.id}>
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
            {!scenesRight && scenes}
          </div>
          <div className="aw-svc__detail">
            {scenesRight && scenes}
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
        {s.tiers && s.tiers.length > 0 && (
          <div className="aw-tiers">
            <p className="aw-svc__k aw-tiers__k">プランと料金</p>
            <ol className="aw-tiers__list">
              {s.tiers.map((t, i) => (
                <li key={t.name} className="aw-tier">
                  <p className="aw-tier__n" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h4 className="aw-tier__name">{t.name}</h4>
                  <p className="aw-tier__size">
                    <b>目安：{t.size}</b>
                    <span>{jp(t.who)}</span>
                  </p>
                  <p className="aw-tier__price">
                    {t.price}
                    <small>（税別）</small>
                  </p>
                  <p className="aw-tier__meet">{jp(t.meet)}</p>
                  <div className="aw-tier__body">
                    <p className="aw-tier__base">{t.base}</p>
                    <ul className="aw-tier__items">
                      {t.items.map((it) => (
                        <li key={it}>{jp(it)}</li>
                      ))}
                    </ul>
                    {t.d && <p className="aw-tier__d">{jp(t.d)}</p>}
                  </div>
                </li>
              ))}
            </ol>
            {s.tiersPace && <p className="aw-tiers__pace">{jp(s.tiersPace)}</p>}
            {s.tiersNote && <p className="aw-tiers__note">{jp(s.tiersNote)}</p>}
          </div>
        )}
        {s.plans && s.plans.length > 0 && (
          <div className="aw-extras">
            <p className="aw-svc__k aw-extras__k">{s.plansTitle ?? "プランと料金"}</p>
            <ul className="aw-extras__list">
              {s.plans.map((p) => (
                <li key={p.name} className="aw-xplan">
                  <div className="aw-xplan__head">
                    <h4 className="aw-xplan__name">{p.name}</h4>
                    {p.meta && <p className="aw-xplan__meta">{jp(p.meta)}</p>}
                  </div>
                  <div className="aw-xplan__body">
                    {p.price && (
                      <p className="aw-xplan__price">
                        {p.price}
                        {(p.tax || p.extra) && (
                          <small>
                            {p.tax ? "（税別）" : ""}
                            {p.extra ?? ""}
                          </small>
                        )}
                      </p>
                    )}
                    {p.prices && p.prices.length > 0 && (
                      <dl className="aw-xplan__prices">
                        {p.prices.map((x) => (
                          <div key={x.k}>
                            <dt>{x.k}</dt>
                            <dd>
                              {x.v}
                              {x.tax && <small>（税別）</small>}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <p className="aw-xplan__d">{jp(p.d)}</p>
                    {p.scope && p.scope.length > 0 && (
                      <div className="aw-xplan__scope">
                        {p.scope.map((g) => (
                          <div key={g.k} className={`aw-xplan__sc ${g.off ? "is-off" : ""}`}>
                            <p className="aw-xplan__sck">
                              {g.k}
                              {g.sub && <span className="aw-xplan__scsub">{jp(g.sub)}</span>}
                            </p>
                            <ul>
                              {g.items.map((it) => (
                                <li key={it}>{jp(it)}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                    {p.notes && p.notes.length > 0 && (
                      <ul className="aw-xplan__notes">
                        {p.notes.map((n) => (
                          <li key={n}>{jp(n)}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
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
