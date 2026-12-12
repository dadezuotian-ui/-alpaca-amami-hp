import { jp } from "./jp";

/** 料金（2026-12-11 確定・すべて税別・最低契約期間なし） */

const PLANS = [
  {
    k: "まずはお試し",
    badge: "1か月・初回のみ",
    price: "5万円",
    unit: "",
    d: "1か月で終わる課題を1つ選び、まず1つ、実際に作って試せます。終わりに、実施報告書（1枚）をお渡しします。",
  },
  {
    k: "改善プラン",
    badge: "作る月・大きく直す月",
    price: "月15万円",
    unit: "",
    d: "月2回の対面とチャットで、ツールや自動化を作ったり、大きく直したりします。パソコン・Wi-Fiの不調の確認も含みます。",
  },
  {
    k: "相談・保守プラン",
    badge: "ふだんのお付き合い",
    price: "月5万円",
    unit: "",
    d: "月1回の対面（またはオンライン）とチャットで、作ったツールやホームページの保守と小さな修正をします。AIやソフトの相談、パソコン・Wi-Fiの不調の確認、業者さんの見積もりのチェックも含みます。",
  },
];

export default function AwPricing() {
  return (
    <>
      <ul className="pr-plans">
        {PLANS.map((p) => (
          <li key={p.k} className="pr-plan" data-rise>
            <span className="aw-rule" data-line aria-hidden="true" />
            <p className="pr-plan__badge">{p.badge}</p>
            <h3 className="pr-plan__k">{p.k}</h3>
            <p className="pr-plan__price">
              {p.price}
              <small>（税別）</small>
            </p>
            <p className="pr-plan__d">{jp(p.d)}</p>
          </li>
        ))}
      </ul>

      <dl className="pr-rows">
        <div className="pr-row" data-rise>
          <span className="aw-rule" data-line aria-hidden="true" />
          <dt>サーバー維持・保守のみ</dt>
          <dd className="pr-row__d">{jp("お試しや単発で作ったツールを、そのまま使い続けたい時の料金です。AIの利用料などの実費は別にかかります。")}</dd>
          <dd className="pr-row__p">
            月1万円<small>＋実費（税別）</small>
          </dd>
        </div>
        <div className="pr-row" data-rise>
          <span className="aw-rule" data-line aria-hidden="true" />
          <dt>単発でのご依頼</dt>
          <dd className="pr-row__d">{jp("プランに入らなくても、1つからお受けしています。")}</dd>
          <dd className="pr-row__p pr-row__p--two">
            <span>
              ツール制作 1つ<b>15万円〜</b>
            </span>
            <span>
              HP制作<b>25万円〜</b>
              <small>（税別）</small>
            </span>
          </dd>
        </div>
      </dl>

      <ul className="pr-fine">
        <li>お試しで作ったツールのうち、サーバーで動かし続けるものは、相談・保守プランかサーバー維持・保守のみに移るか、使わなければ止めるかを選べます。</li>
        <li>AIの利用料など、実費がかかる場合があります。</li>
        <li>予約・受発注・在庫などの大きなシステムは、内容をうかがってからお見積もりします。</li>
        <li>ALPACAは奄美大島が拠点のため、遠方へ伺う時は交通費をいただきます。</li>
      </ul>
    </>
  );
}
