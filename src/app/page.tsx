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
      { k: "単発メニュー（定型）", v: "1つ 7万円", tax: true },
      { k: "月額のプラン", v: "月3万円〜", tax: true },
      { k: "ツール制作（オーダーメイド）", v: "25万円〜", tax: true },
    ],
    lead: "紙とExcelと手作業で続けてきた仕事を、御社のやり方に合わせたツールにします。毎朝のチェックや書き写しのような、決まった作業の自動化もお受けします。",
    sub: "決まった型の単発メニュー（1つ7万円）から始めることも、月額のプランで毎月1テーマずつ順番に作って育てることもできます。",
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
          "日々のIT・AIの相談（LINE公式・Googleマップ・ソフト活用など）",
          "ホームページや予約画面の文言・メニュー・写真の更新",
          "今お使いのツールや表を使った簡単な自動化",
          "お使いのツールの小さな改善（毎月1テーマずつ）",
          "作ったツールのシステム維持（稼働維持・バックアップこみ）",
        ],
        d: "相談や更新なら、初期費用なしで最初から始められます。予約フォームや1ページサイトなどの導入から始める場合は、1か月目は単発メニュー（7万円）のみで制作し、公開後の2か月目から月3万円で運用と改善を続けられます。",
      },
      {
        name: "Teamプラン",
        size: "4〜10名ほど",
        who: "小規模の法人・複数のスタッフで使う会社",
        price: "月7万円",
        meet: "月1〜2回の対面（またはオンライン）＋チャット",
        base: "Smallプランの内容に加えて",
        items: [
          "専用ツールの制作や、メール自動取り込み・専用AIなどの自動化（毎月1テーマずつ）",
          "スタッフごとのアカウント・権限分けと、入力ミスの防止",
          "今お使いのソフトや、複数のツールの連携・定着フォロー",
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
      "新しいツールや1ページサイトの導入は、決まった型の単発メニュー（1つ7万円）からでも始められます。複数スタッフで使う仕組みや毎月の自動化はTeamプラン以上で優先順位をつけて少しずつ進め、独自仕様の一括制作や複数ページのホームページ制作、大規模な開発は単発スポット（25万円〜）で承ります。",
    tiersNote: "人数は目安です。複数店舗や業務内容に合わせて、お話をうかがったうえでご案内します。料金はすべて税別で、初期費用も最低契約期間もありません。サーバー代やAIの利用料などの外部サービス費用は、どのプランでも別途実費をご負担いただきます（導入前に目安をご案内します）。",
    plansTitle: "ほかの料金",
    plans: [
      {
        name: "単発メニュー（定型）",
        meta: "月額のプランなしで・1つから頼める",
        price: "1つ 7万円",
        tax: true,
        d: "決まった型でお作りする、単機能のメニューです。顧問契約なしでも1つからご依頼いただけます。Smallプランとあわせて始める場合も、制作する1か月目はこの7万円のみで、その月の顧問料はかかりません。",
        scope: [
          {
            k: "納品のみで完了するもの",
            sub: "月額の費用はかかりません",
            items: ["Googleマップ（ビジネスプロフィール）の集客整備", "LINE公式アカウントの初期構築（リッチメニュー画像・導線ボタン・自動応答）"],
          },
          {
            k: "公開・稼働を伴うもの",
            sub: "ALPACAに管理を任せる場合は、2か月目からSmallプランまたはシステム維持",
            items: [
              "名刺代わりの1ページ紹介サイト（スマホ対応）",
              "求人・アルバイト募集の1ページ＋LINE応募ボタン",
              "観光客・お客様向けの多言語案内・メニュー1ページ（卓上QRコード付き）",
              "メニュー・商品の原価・利益計算ツール",
              "LINEかんたん予約・季節商品の注文フォーム＋スマホ台帳（日別・時間帯別の標準型）",
            ],
          },
        ],
        notes: [
          "LINE公式アカウントの初期構築は標準管理画面の範囲、LINE予約・注文フォームは予約内容が入った状態でLINEトークが開く標準方式です。独自仕様の制作や複数機能の組み合わせは、下の単発スポット（25万円〜）または月額のプランで承ります。",
          "公開・稼働を伴うものを自社でサーバー・データ管理できる場合は、月額の費用はかかりません。使わなくなった場合は運用を停止するだけで、解約金や後からの差額請求はありません。",
        ],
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
        meta: "独自仕様の一括制作・買い切り",
        prices: [
          { k: "ツール制作", v: "25万円〜", tax: true },
          { k: "ホームページ制作", v: "25万円〜", tax: true },
          { k: "大規模システム開発", v: "要見積もり" },
        ],
        d: "お店や会社のやり方に合わせた独自仕様のツール制作や、複数ページのホームページ制作、急ぎの一括納品、大規模な開発を承ります。",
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
    prices: [
      { k: "1ページ紹介サイト（定型）", v: "7万円", tax: true },
      { k: "ホームページ制作", v: "25万円〜", tax: true },
    ],
    lead: "ホームページが必要な方には、1枚もののLPや会社案内のサイトもお作りします。",
    scenes: ["会社のページがなく、紹介された時に見せる先がない", "何年も前に作ったまま、中身が古くなっている"],
    items: ["LP（1枚のページ）", "会社案内のサイト"],
    note: "顧問契約なしでも単発でお受けします。名刺代わりのシンプルな1ページ紹介サイトや求人1ページは単発メニュー（定型・7万円）、複数ページのサイトや独自デザインの制作は25万円〜で承ります。",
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
  { q: "ツール制作を1つだけでも依頼できますか？", a: "はい、ご依頼いただけます。月額のプランにご契約いただかなくても、決まった型の単発メニュー（Googleマップの集客整備、LINE公式アカウントの初期構築、1ページ紹介サイト、求人1ページ、多言語案内ページ、原価・利益計算ツール、標準型のLINE予約・注文フォーム）は1つ7万円（税別）、独自仕様のツール制作や複数ページのホームページ制作は25万円（税別）から承っております。稼働の維持をALPACAに任せたい場合は、2か月目からシステム維持（月1.5万円〜・税別）または月額のプランをご利用いただけます。" },
  { q: "7万円の単発メニューと、月3万円のSmallプランはどう組み合わせられますか？", a: "予約フォームや1ページサイトなどの導入から始める場合、制作する1か月目は単発メニューの7万円（税別）のみで、その月の顧問料はかかりません。公開した2か月目から、日々の更新・IT相談・月1テーマの小さな改善までまとめて任せる場合はSmallプラン（月3万円・税別）、稼働の維持だけを任せる場合はシステム維持（月1.5万円・税別）をお選びいただけます。Googleマップの整備やLINE公式アカウントの初期構築は7万円の納品のみで完了し、月額の費用はかかりません。" },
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
