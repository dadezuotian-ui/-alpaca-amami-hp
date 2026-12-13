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
 * その下は本番（e30b1a5・award-p2）の骨組みに戻し、中身を 12/11 の新プランへ入れ替えた:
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
  { t: "聞く", d: "どんなお客さんに、何を伝えたいかを聞きます" },
  { t: "組み立てる", d: "載せる中身と順番を決めて、見積もりを出します" },
  { t: "作る", d: "文章と見た目を作ります。途中で画面を見てもらいます" },
  { t: "公開する", d: "公開した後も、直したい所があれば相談できます" },
];

// Our Services のタブ。12/11 新方針: 主役は業務ツール・自動化・AI活用、ホームページ制作は控えめに3番目（料金の正は facts/business.md）
const SERVICES: Service[] = [
  {
    id: "tools",
    tab: "業務ツール・|自動化",
    en: "Tools & Automation",
    name: "業務ツール・自動化",
    nameEm: 9,
    prices: [
      { k: "まずはお試し", v: "5万円", tax: true, note: "初回のみ" },
      { k: "ツール制作 1つ", v: "15万円〜", tax: true },
      { k: "大きいシステム", v: "要見積もり" },
    ],
    lead: "紙とExcelと手作業で続けてきた仕事を、御社のやり方に合わせたツールにします。毎朝のチェックや書き写しのような、決まった作業の自動化もお受けします。",
    sub: "最初は1か月のお試しで、まず1つ、実際に作って試せます。",
    scenes: [
      "領収書や請求書を、毎月手で打ち直している",
      "LINEやメールで届いた予約・注文を、表に書き写している",
      "毎朝、同じ画面を開いて数字を確認している",
    ],
    itemsTitle: "たとえば、こんなものが作れます",
    items: ["領収書の読み取りと整理", "見積書・請求書づくり", "LINE予約・注文メールの取り込み", "御社専用の管理画面", "毎朝のチェックと通知"],
    note: "予約・受発注・在庫のような大きいシステムは、内容を聞いてお見積もりします。",
    flowTitle: "進め方",
    flow: [
      { t: "聞く", d: "今の作業を、だれがどの順でやっているか聞きます" },
      { t: "決める", d: "最初に作るものを1つ決めて、料金を出します" },
      { t: "作る", d: "今のやり方に合わせて作ります。途中で画面を見てもらいます" },
      { t: "使えるようにする", d: "社員さんが自分で使えるまで教えます" },
    ],
  },
  {
    id: "komon",
    tab: "IT顧問・|AI相談",
    en: "IT Advisor",
    name: "IT顧問・AI相談",
    nameEm: 7.5,
    prices: [{ k: "顧問料", v: "月5万円〜", tax: true }],
    lead: "作ったツールの手直しから、AIやソフトの使い方、パソコンやWi-Fiの困りごとまで、ITのことをまとめて相談できます。月ごとに顔を合わせて話し、ふだんはチャットで受けます。",
    scenes: [
      "ソフトやAIのことを聞ける人が、社内にいない",
      "作ったツールを、使いながら少しずつ直したい",
      "パソコンやWi-Fiの調子が悪い時、まず見てほしい",
    ],
    plans: [
      {
        name: "まずはお試し",
        meta: "1か月・初回のみ",
        price: "5万円",
        tax: true,
        d: "1か月で終わる課題を1つ選び、まず1つ、実際に作って試せます。終わりに実施報告書（1枚）をお渡しします。",
      },
      { name: "改善プラン", meta: "月2回の対面＋チャット", price: "月15万円", tax: true, d: "ツールや自動化を作ったり、大きく直したりします。" },
      {
        name: "相談・保守プラン",
        meta: "月1回の対面＋チャット",
        price: "月5万円",
        tax: true,
        d: "作ったツールの保守や小さな修正、AIやソフトの相談、パソコンやWi-Fiの不調の切り分けをします。",
      },
      {
        name: "サーバー維持・保守のみ",
        meta: "",
        price: "月1万円",
        tax: true,
        extra: "＋実費",
        d: "お試しなどで作ったツールを、そのまま使い続けたい時に。AIの利用料などの実費は別にかかります。",
      },
    ],
    note: "最低契約期間はなく、プランは月ごとに上げ下げできます。顧問契約なしで、ツール制作やホームページ制作だけを頼むこともできます。",
    flowTitle: "毎月の流れ",
    flow: [
      { t: "話す", d: "顔を合わせて、今困っていることを聞きます" },
      { t: "決める", d: "その月にやることを決めます。急ぎのものから先に" },
      { t: "やる", d: "作る、直す、使い方を教える。チャットの相談にも返事します" },
      { t: "見直す", d: "使われているかを見て、次の月のプランを決めます" },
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
    note: "顧問契約なしでも、単発でお受けします。",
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
    t: "頼む先がひとつで済む",
    d: "ツール作りも、AIやソフトの相談も、パソコンやWi-Fiの困りごとも。別々の業者を探さなくても、ALPACAにまとめて相談できます。",
  },
  { n: "2", t: "今のやり方に合わせる", d: "紙やExcelで回している流れを聞いて、そのやり方に合わせて作ります。社員さんが自分で使えるまで教えます。" },
  {
    n: "3",
    t: "顔を知っている相手に頼める",
    d: "奄美の会社なら、メールの向こうの知らない業者ではなく、顔を知っている相手に頼めます。最低契約期間はなく、プランは月ごとに上げ下げできます。",
    note: "※ 島外の会社とは、画面ごしでも進められます。ALPACAは奄美大島が拠点のため、遠方へ伺う時は交通費をいただきます。",
  },
];

const FAQS = [
  { q: "何から始めればいい？", a: "まずは話を聞かせてください。最初の相談は無料です。困っている作業を短く書いてもらえれば、そこから一緒に考えます。" },
  { q: "ツールを、1つだけでも頼める？", a: "頼めます。プランに入らなくても、ツール制作は1つ15万円（税別）からお受けしています。ホームページの制作も、25万円（税別）からお受けしています。" },
  { q: "お試しのあとは、どうなる？", a: "お試しは1か月・初回のみ、5万円（税別）です。まず1つ、実際に作って試せます。Excelのひな形や手順書など、サーバーが要らないものはそのままお渡しします。サーバーで動かし続けるツールは、相談・保守プラン（月5万円）か、サーバー維持・保守のみ（月1万円＋実費）に移るか、使わなければ止めるかを選べます。追加の買い取り費用はかかりません。" },
  { q: "途中でやめたり、プランを変えたりできる？", a: "できます。最低契約期間はなく、プランは月ごとに上げ下げできます。変更や解約は、前の月の末日までにご連絡ください。" },
  { q: "パソコンが苦手な社員さんでも使える？", a: "大丈夫です。社員さんが自分で使えるようになるまで教えます。" },
  { q: "パソコンやWi-Fiの調子が悪い時も相談できる？", a: "改善プランと相談・保守プランのお客さんは、不調の原因の確認まで一緒に見ます。修理や部品の交換、大がかりな配線が要る時は、地元の業者さんにおつなぎします。" },
  { q: "奄美以外の会社でも頼める？", a: "頼めます。ふだんは画面ごしで進めます。" },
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
              {jp("ALPACAは、奄美大島で、地元の会社の紙と手作業を減らす仕事をしています。ツール作りも、作業の自動化も、AIの使い方の相談も、ここでお受けします。")}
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
            {jp("どの仕事で困っているか、短く書いてもらえれば大丈夫です。最初の相談は無料です。ご連絡はいつでもどうぞ。返信は基本1営業日以内です。")}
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
