import type { Metadata } from "next";
import "@/components/award/aw.css";
import { TOP_FONTS_HREF } from "@/components/award/fonts";
import { jp } from "@/components/award/jp";
import AwHeader from "@/components/award/AwHeader";
import AwMotion from "@/components/award/AwMotion";
import AwFaq from "@/components/award/AwFaq";
import AwForm from "@/components/award/AwForm";
import AwSamples from "@/components/award/AwSamples";
import AwServices, { type Service } from "@/components/award/AwServices";
import AwHero from "@/components/award/AwHero";
import AwFoot from "@/components/award/AwFoot";
import { SITE } from "@/lib/site";

/**
 * ALPACA トップ（2026-12-13）
 * 一番上: 正式なキャッチコピー「ITのこと、まるごと。」の画像（12/12 大地さん選定）
 * その下は本番（e30b1a5・award-p2）の骨組みに戻し、中身を 12/11 の新プランへ入れ替えた（料金は 12/15 の Small／Team／Company の3プラン）:
 *   (01) Our Services の3タブ → (02) Sample Sites → (03) 黒い帯 Sound familiar? → (04) 頼む理由 1・2・3
 *   → (05) ALPACAについて → (06) よくある質問 → (07) お問い合わせ
 * 見た目は award-p2（生成り・墨・朱・明朝と罫線・英語の手書き見出し）。文言と料金の正は facts/business.md
 */

export const metadata: Metadata = {
  title: { absolute: SITE.title },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: "/",
    siteName: "ALPACA",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE.ogAlt }],
  },
};

// 見本の下に出す、頼んだ時の進め方（ホームページ）
const FLOW_HP = [
  { t: "うかがう", d: "どなたに何を伝えたいか、目的やご要望をうかがいます。" },
  { t: "構成案・お見積もり", d: "載せる内容と構成を整理し、お見積もりをご提示します。" },
  { t: "制作", d: "文章とデザインを制作します。途中で画面をご確認いただきます。" },
  { t: "公開・運用", d: "公開後も、修正や更新があればいつでもご相談いただけます。" },
];

// Our Services のタブ。12/11 新方針: 主役は業務ツール・自動化・AI活用、ホームページ制作は控えめに3番目
// 料金は 12/16 確定の3プラン（Smallプラン／Teamプラン／Companyプラン）。正は facts/business.md・言い方は rules/02-wording.md
const SERVICES: Service[] = [
  {
    id: "tools",
    tab: "業務ツール・|自動化",
    en: "Tools & Automation",
    name: "業務ツール・自動化",
    nameEm: 9,
    prices: [
      { k: "月額のプラン", v: "月3万円〜", tax: true },
      { k: "ツール制作（単発）", v: "25万円〜", tax: true },
      { k: "大きなシステム", v: "要見積もり" },
    ],
    lead: "紙とExcelと手作業で続けてきた仕事を、御社のやり方に合わせたツールにします。毎朝のチェックや書き写しのような、決まった作業の自動化もお受けします。",
    sub: "月額のプランなら、毎月1テーマずつ順番に作って育てていけます。Teamプラン・Companyプランにあたる会社は、1か月のお試しで、まず1つ、実際に作って試せます。",
    scenes: [
      "領収書や請求書を、毎月手で打ち直している",
      "LINEやメールで届いた予約・注文を、表に書き写している",
      "毎朝、同じ画面を開いて数字を確認している",
    ],
    itemsTitle: "たとえば、こんなものが作れます",
    items: ["領収書の読み取りと整理", "見積書・請求書の作成", "LINE予約・注文メールの取り込み", "御社専用の管理画面", "毎朝のチェックと通知"],
    note: "予約・受発注・在庫のような大きなシステムは、内容をうかがったうえでお見積もりします。",
    flowTitle: "進め方",
    flow: [
      { t: "うかがう", d: "現在の作業を、どなたがどの順番で行っているかうかがいます。" },
      { t: "計画・お見積もり", d: "最初に取り組む内容を1つ決め、お見積もりをご提示します。" },
      { t: "制作", d: "今のやり方に合わせて制作します。途中で画面をご確認いただきます。" },
      { t: "定着サポート", d: "現場の皆さまが無理なく使いこなせるまで、操作方法も丁寧にご案内します。" },
    ],
  },
  {
    id: "komon",
    tab: "IT顧問・|AI相談",
    en: "IT Advisor",
    name: "IT顧問・AI相談",
    nameEm: 7.5,
    prices: [{ k: "顧問料", v: "月3万円〜", tax: true }],
    lead: "専用ツールの制作や作業の自動化から、ホームページの更新、AIやソフトのご相談、パソコンやWi-Fiの不調確認まで、ITのことを月額でまとめてお任せいただけます。毎月の定例でお話しし、普段のご相談はチャットで承ります。",
    sub: "プランは、社員さんの人数や業務内容に合わせてお選びいただけます。",
    scenes: [
      "ソフトやAIのことを聞ける人が、社内にいない",
      "作ったツールを、使いながら少しずつ直したい",
      "パソコンやWi-Fiの調子が悪い時、まず見てほしい",
    ],
    tiers: [
      {
        name: "Smallプラン",
        size: "1〜3名ほど",
        who: "個人店・家族経営・1店舗",
        price: "月3万円",
        meet: "月1回の対面（またはオンライン）＋チャット",
        base: "できること",
        items: [
          "予約・管理画面・原価計算・売上の集計など、専用ツールの制作",
          "作業の自動化",
          "ホームページの制作・更新",
          "日々のIT・AIの相談",
          "作ったものの保守",
        ],
        d: "ホームページや専用ツールも、優先順位をつけて少しずつ作って育てていきます。最低契約期間がないため、最初からこのプランで始められます。",
      },
      {
        name: "Teamプラン",
        size: "4〜10名ほど",
        who: "小規模の法人・複数のスタッフで使う会社",
        price: "月7万円",
        meet: "月1〜2回の対面（またはオンライン）＋チャット",
        base: "Smallプランの内容に加えて",
        items: [
          "スタッフごとのアカウント・権限分けと、入力ミスの防止",
          "今お使いのソフトや、複数のツールの連携",
          "現場で使い続けてもらうためのフォロー",
        ],
      },
      {
        name: "Companyプラン",
        size: "11名以上",
        who: "法人向け・複数の拠点・会社全体に関わる業務",
        price: "月15万円〜",
        meet: "月2回の対面＋チャット",
        base: "Teamプランの内容に加えて",
        items: ["会社全体の業務の見直し", "止まると仕事に大きく響く仕組みの運用", "優先対応"],
      },
    ],
    tiersPace:
      "どのプランでも、ホームページや専用ツールの制作に対応します。プランの料金に応じたペースで、優先順位をつけて少しずつ進めます（ホームページや大きめの仕組みは、複数月に分けて進めます）。急ぎの案件や一括での納品、大規模な開発は、単発スポットで承ります。",
    tiersNote: "人数は目安です。複数店舗や業務内容に合わせて、お話をうかがったうえでご案内します。料金はすべて税別で、初期費用も最低契約期間もありません。サーバー代やAIの利用料などの外部サービス費用は、どのプランでも別途実費をご負担いただきます（導入前に目安をご案内します）。",
    plansTitle: "ほかの料金",
    plans: [
      {
        name: "まずはお試し",
        meta: "1か月・初回1回限り",
        price: "3万円",
        tax: true,
        d: "Teamプラン・Companyプランにあたる会社向けです。まず1つ、実際に作って試せます。終わりに実施報告書（1枚）をお渡しします。",
      },
      {
        name: "システム維持",
        meta: "ALPACAに管理を任せる場合",
        prices: [
          { k: "Small向け", v: "月1.5万円", tax: true },
          { k: "Team向け", v: "月3万円", tax: true },
          { k: "Company向け", v: "月5万円〜", tax: true },
        ],
        d: "必要なツールが一通り整ったあとは、いつでもシステム維持へ切り替えて、作ったツールを動かし続けられます。サーバー・データの管理をALPACAにお任せいただくプランで、内容は稼働の維持だけです。",
        scope: [
          { k: "含まれるもの", items: ["サーバー・データの稼働維持", "定期バックアップの維持", "ALPACA側の不具合で止まった時の復旧"] },
          {
            k: "含まれないもの",
            sub: "別途お見積もり、または月額のプランで対応します",
            off: true,
            items: [
              "画面・文言・項目の修正",
              "機能の追加",
              "操作のご質問・日々のIT相談",
              "LINE・Googleなど外部サービスの仕様変更に合わせた改修",
              "お客様側の誤操作によるデータの復元",
            ],
          },
        ],
        notes: [
          "サーバー・データを自社で管理できる場合は、システム維持は不要です。最低契約期間も解約金もありません。",
          "自社の環境への移行作業をALPACAが行う場合は、別途、移行作業費（お見積もり）をいただきます。引き渡し後は自社で管理いただきます。",
          "使わなくなった場合は運用を停止するだけで、解約金や追加の買い切り費用はかかりません。",
        ],
      },
      {
        name: "単発スポット",
        meta: "月額のプランなしで・買い切り",
        prices: [
          { k: "ツール制作", v: "25万円〜", tax: true },
          { k: "ホームページ制作", v: "25万円〜", tax: true },
          { k: "大規模システム開発", v: "要見積もり" },
        ],
        d: "顧問契約がなくても、制作だけをご依頼いただけます。急ぎの案件や一括での納品、大規模な開発もこちらで承ります。",
        notes: [
          "納品時から自社で管理いただけます。その場合、月額の費用はかかりません。稼働の維持をALPACAに任せたい場合のみ、上のシステム維持をご利用ください。",
        ],
      },
    ],
    flowTitle: "毎月の流れ",
    flow: [
      { t: "お打ち合わせ", d: "対面またはオンラインで、今お困りのことをうかがいます。" },
      { t: "優先順位の整理", d: "その月に取り組む内容を整理し、急ぎのものから進めます。" },
      { t: "制作・サポート", d: "ツールの制作や改善、操作のご案内を進めます。チャットのご相談にも随時お返事します。" },
      { t: "振り返り", d: "現場での使われ方を確認し、翌月に取り組む内容を一緒に決めます。" },
    ],
  },
  {
    id: "web",
    tab: "ホームページ|制作",
    en: "Websites",
    name: "ホームページ制作",
    nameEm: 8,
    prices: [{ k: "料金", v: "25万円〜", tax: true }],
    lead: "ホームページが必要な方には、1枚もののLPや会社案内のサイトもお作りします。",
    scenes: ["会社のページがなく、紹介された時に見せる先がない", "何年も前に作ったまま、中身が古くなっている"],
    items: ["LP（1枚のページ）", "会社案内のサイト"],
    note: "顧問契約なしでも、単発でお受けします。月額のプランの中で、複数月に分けて少しずつ進めることもできます。",
    link: { href: "#samples", label: "デザイン見本10本を見る" },
  },
];

// 黒い帯（社長の困りごと）。大きな字で読ませるので、句のかたまりを手で切る
const VOICES = [
  ["「同じ数字を、", "毎日", "手で打ち直してる」"],
  ["「パソコンの不調、", "毎回だれかに", "聞いてる」"],
  ["「AI、", "気にはなってる」"],
];

// ALPACAに頼む理由。交通費の注記はページ全体でここ1か所だけ（facts/business.md）
const REASONS = [
  {
    n: "1",
    t: "相談先がひとつで済む",
    d: "ツールの制作も、AIやソフトのご相談も、パソコンやWi-Fiの困りごとも。どこに聞けばいいか迷ったら、まずALPACAにまとめてご相談いただけます。",
  },
  { n: "2", t: "今のやり方に合わせる", d: "紙やExcelで回している流れをうかがい、今のやり方に合わせてお作りします。現場で定着するまで、使い方も一緒にサポートします。" },
  {
    n: "3",
    t: "顔を知っている相手に頼める",
    d: "奄美のお店・会社には、こちらから伺います。顔を合わせて話しながら進められます。",
    note: "※ 島外のお店・会社様とも、オンラインで進められます。ALPACAは奄美大島が拠点のため、遠方へ伺う場合は交通費を別途ご負担いただいております。",
  },
];

const FAQS = [
  { q: "何から始めればよいでしょうか？", a: "まずは現在のお悩みをお聞かせください。初回のご相談は無料です。お困りの作業を短くお送りいただければ、そこから一緒に整理します。" },
  { q: "ツール制作を1つだけでも依頼できますか？", a: "はい、ご依頼いただけます。月額のプランにご契約いただかなくても、ツール制作は25万円（税別）から、ホームページ制作は25万円（税別）から承っております。納品時から自社で管理いただけるため、月額の費用はかかりません。稼働の維持をALPACAに任せたい場合は、システム維持（月1.5万円〜・税別）をご利用いただけます。" },
  { q: "お試しのあとはどうなりますか？", a: "お試しは1か月・初回1回限りで、3万円（税別）です。Teamプラン・Companyプランにあたる会社様向けで、まず1つ、実際に作って試せます。Excelのひな形や手順書などサーバーが不要なものはそのままお渡しします。サーバーで動かし続けるツールを継続される場合は、Teamプラン・Companyプラン、またはシステム維持（月1.5万円〜・税別）へ切り替えます。継続されない場合は運用を停止するだけで、解約金や追加の買い切り費用はかかりません。3名ほどまでのお店は、お試しを挟まずに月3万円（税別）のSmallプランから始められます。" },
  { q: "途中で解約したり、プランを変更したりできますか？", a: "はい、可能です。最低契約期間はありません。プランの変更や解約は、変更・終了を希望される月の前月末日までにご連絡ください。必要なツールが一通り整ったあとは、システム維持（月1.5万円〜・税別）へ切り替えることもできます。サーバー・データを自社で管理される場合は、システム維持は不要です。" },
  { q: "パソコンが苦手なスタッフでも使えますか？", a: "はい、大丈夫です。現場の皆さまが無理なく使いこなせるまで、操作方法も丁寧にご案内します。" },
  { q: "パソコンやWi-Fiの調子が悪い時も相談できますか？", a: "月額のプランをご契約中であれば、まずは状況をうかがい、原因の切り分けまで一緒に行います。機器の修理や部品交換、大がかりな配線が必要な場合は、地元の専門業者様におつなぎします。" },
  { q: "奄美大島以外の会社でも依頼できますか？", a: "はい、ご依頼いただけます。普段の打ち合わせやサポートはオンラインで進めます。" },
];

const ABOUT_VOICES = [
  "この紙の見積もり、どうにかならない？",
  "毎朝のチェック、機械にやらせられない？",
  "AIって、うちでも使える？",
];

const COMPANY: [string, React.ReactNode][] = [
  ["屋号", "ALPACA"],
  ["代表", "作田 大地（さくだ だいち）"],
  ["事業内容", "業務ツールの制作・自動化／IT顧問・AIの活用相談／ホームページ制作など"],
  ["所在地", SITE.address],
];

function SecHead({ n, title, id }: { n: string; title: React.ReactNode; id: string }) {
  return (
    <header className="aw-sechead">
      <p className="aw-sechead__n" aria-hidden="true">
        ({n})
      </p>
      <h2 className="aw-sechead__t" id={id} data-rise>
        {title}
      </h2>
    </header>
  );
}

function HandTitle({ text, w, fid }: { text: string; w: number; fid: string }) {
  // 手書きの英語見出し。画面に入ると一筆ずつ書かれ、そのあと少しぐにゃっと揺れ続ける（AwMotion が is-in を付ける）
  return (
    <span className="aw-hand" data-hand>
      <span className="aw-sr">{text}</span>
      <svg viewBox={`0 0 ${w} 200`} aria-hidden="true" className="aw-hand__svg" style={{ maxWidth: `${(w / 1000) * 920}px` }}>
        <defs>
          <filter id={fid} x="-5%" y="-10%" width="110%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="3" result="n">
              <animate attributeName="baseFrequency" dur="6s" values="0.012;0.02;0.012" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="n" scale="7" />
          </filter>
        </defs>
        <text x="8" y="158" className="aw-hand__t" filter={`url(#${fid})`}>
          {text}
        </text>
      </svg>
    </span>
  );
}

function Arrow() {
  return (
    <svg className="aw-arrow" viewBox="0 0 20 12" aria-hidden="true">
      <path d="M0 6h18M13 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="aw aw-jpf">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={TOP_FONTS_HREF} precedence="default" />
      {/* 動きを許す人だけ、最初の形（隠した状態）を描画前に入れる。ちらつき防止 */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var c=document.documentElement.classList;c.add('aw-anim');setTimeout(function(){if(!c.contains('aw-js-ok'))c.remove('aw-anim')},6000)}}catch(e){}`,
        }}
      />
      <a href="#work" className="aw-skip">
        本文へ
      </a>
      <AwHeader />

      <AwHero />

      {/* (01) 仕事3つ: タブで切り替え。最初に開くのは業務ツール・自動化 */}
      <section className="aw-sec aw-work" id="work" aria-labelledby="aw-work-h">
        <div className="aw-wrap">
          <SecHead n="01" id="aw-work-h" title={<HandTitle text="Our Services" w={1000} fid="aw-hand-w1" />} />
          <AwServices services={SERVICES} />
        </div>
      </section>

      {/* (02) ホームページのデザイン見本10本（必要な方向け） */}
      <section className="aw-sec aw-samples" id="samples" aria-labelledby="aw-samples-h">
        <div className="aw-wrap">
          <AwSamples flow={FLOW_HP} head={<SecHead n="02" id="aw-samples-h" title={<HandTitle text="Sample Sites" w={1060} fid="aw-hand-w5" />} />} />
        </div>
      </section>

      {/* (03) よく聞く話（黒い帯） */}
      <section className="aw-sec aw-voice" id="voice" aria-labelledby="aw-voice-h">
        <div className="aw-wrap">
          <SecHead n="03" id="aw-voice-h" title={<HandTitle text="Sound familiar?" w={1180} fid="aw-hand-w2" />} />
          <ul className="aw-voice__list">
            {VOICES.map((v, i) => (
              <li key={i} className="aw-voice__q" data-voice>
                {v.map((c) => (
                  <span key={c} className="aw-ph">
                    {c}
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* (04) 頼む理由 */}
      <section className="aw-sec aw-reason" id="reason" aria-labelledby="aw-reason-h">
        <div className="aw-wrap">
          <SecHead n="04" id="aw-reason-h" title="ALPACAに頼む理由" />
          <ul className="aw-reason__list">
            {REASONS.map((r) => (
              <li key={r.n} className="aw-reason__item">
                <span className="aw-rule" data-line aria-hidden="true" />
                <div className="aw-reason__in" data-rise>
                  <p className="aw-reason__n" aria-hidden="true">
                    {r.n}
                  </p>
                  <h3 className="aw-reason__t">{jp(r.t)}</h3>
                  <p className="aw-reason__d">{jp(r.d)}</p>
                  {r.note && <p className="aw-reason__note">{jp(r.note)}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ALPACAについて */}
      <section className="aw-sec aw-about" id="about" aria-labelledby="aw-about-h">
        <div className="aw-wrap aw-about__in">
          <div className="aw-about__markbox" aria-hidden="true">
            <div className="aw-about__mark" data-mark />
          </div>
          <div className="aw-about__body">
            <SecHead n="05" id="aw-about-h" title="ALPACAについて" />
            <h3 className="aw-about__q" data-rise>
              {jp("これ、だれに聞けばいい？")}
            </h3>
            <ul className="aw-about__voices" data-rise>
              {ABOUT_VOICES.map((v) => (
                <li key={v}>{jp(`${v}」`)}</li>
              ))}
            </ul>
            <p className="aw-about__txt" data-rise>
              {jp("ALPACAは、奄美大島で、地元のお店や会社の紙と手作業を減らす仕事をしています。ツールの制作も、作業の自動化も、AI活用のご相談も、まとめてお任せください。")}
            </p>
            <p className="aw-about__txt aw-about__txt--end" data-rise>
              {jp("迷ったら、まずALPACAに聞いてください。")}
            </p>
            <dl className="aw-company">
              {COMPANY.map(([k, v]) => (
                <div key={k} className="aw-company__row">
                  <span className="aw-rule" data-line aria-hidden="true" />
                  <dt>{k}</dt>
                  <dd>{typeof v === "string" ? jp(v) : v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* よくある質問 */}
      <section className="aw-sec aw-faqsec" id="faq" aria-labelledby="aw-faq-h">
        <div className="aw-wrap aw-faqsec__in">
          <SecHead n="06" id="aw-faq-h" title="よくある質問" />
          <AwFaq items={FAQS.map((f) => ({ key: f.q, q: jp(f.q), a: jp(f.a) }))} />
        </div>
      </section>

      {/* 問い合わせ */}
      <section className="aw-contact" id="contact" aria-labelledby="aw-contact-h">
        <div className="aw-wrap">
          <p className="aw-contact__n" aria-hidden="true">
            (07)
          </p>
          <h2 className="aw-contact__h" id="aw-contact-h">
            <span className="aw-nb">まずは話を</span>
            <span className="aw-nb">聞かせてください。</span>
          </h2>
          <p className="aw-contact__lead" data-rise>
            {jp("お困りの作業について、一言だけでもお送りいただければ十分です。初回のご相談は無料です。お電話は平日9時〜18時、メール・フォームは24時間受け付けております（返信は原則1営業日以内です）。")}
          </p>
          <div className="aw-contact__grid">
            <div className="aw-contact__direct" data-rise>
              <a href={SITE.contact.emailHref} className="aw-contact__big">
                <span className="aw-contact__k">メール</span>
                <span className="aw-contact__v">
                  {SITE.contact.email.split("@")[0]}
                  <wbr />@{SITE.contact.email.split("@")[1]}
                </span>
                <Arrow />
              </a>
              <a href={SITE.contact.telHref} className="aw-contact__big">
                <span className="aw-contact__k">電話</span>
                <span className="aw-contact__v">{SITE.contact.tel}</span>
                <Arrow />
              </a>
              <a href={SITE.contact.instagramUrl} className="aw-contact__big" target="_blank" rel="noopener noreferrer">
                <span className="aw-contact__k">Instagram</span>
                <span className="aw-contact__v">{SITE.contact.instagramHandle}</span>
                <Arrow />
              </a>
            </div>
            <AwForm />
          </div>
        </div>
      </section>

      <AwFoot word />

      <AwMotion />
    </div>
  );
}
