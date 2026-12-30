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
 * その下は本番（e30b1a5・award-p2）の骨組みに戻し、中身を 12/11 の新プランへ入れ替えた（12/30 から金額表は載せず個別お見積もり）:
 *   (01) Our Services の3タブ → (02) Sample Sites → (03) 黒い帯 Sound familiar? → (04) 頼む理由 1・2・3
 *   → (05) ALPACAについて → (06) よくある質問 → (07) お問い合わせ
 * 見た目は award-p2（生成り・墨・朱・明朝と罫線・英語の手書き見出し）。文言の正は facts/business.md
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
// 12/30 経営方針の変更: 金額表は載せず、個別お見積もり＋安心約束（初回無料・事前の合意なき追加請求なし・最低契約期間なし）に統一。言い方は rules/02-wording.md
const SERVICES: Service[] = [
  {
    id: "tools",
    tab: "業務ツール・|自動化",
    en: "Tools & Automation",
    name: "業務ツール・自動化",
    nameEm: 9,
    lead: "紙とExcelと手作業で続けてきた仕事を、御社のやり方に合わせたツールにします。毎朝のチェックや書き写しのような、決まった作業の自動化もお受けします。",
    sub: "必要なツール1つだけの単発制作でも、月々の伴走（IT顧問）で優先順位をつけて順番に作って育てる形でもご依頼いただけます。",
    scenes: [
      "領収書や請求書を、毎月手で打ち直している",
      "LINEやメールで届いた予約・注文を、表に書き写している",
      "毎朝、同じ画面を開いて数字を確認している",
    ],
    itemsTitle: "たとえば、こんなものが作れます",
    items: ["領収書の読み取りと整理", "見積書・請求書の作成", "LINE予約・注文メールの取り込み", "御社専用の管理画面", "毎朝のチェックと通知"],
    note: "ご要望とご予算をうかがったうえで、作業の前に必ずお見積もりをご提示します。初回のご相談は無料です。",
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
    lead: "専用ツールの制作や作業の自動化から、ホームページの更新、AIやソフトのご相談、パソコンやWi-Fiの不調確認まで、ITのことを月々の定額でまとめてお任せいただけます。毎月の定例でお話しし、普段のご相談はチャットで承ります。",
    sub: "業務の範囲や規模をうかがったうえで、御社に合った月々の費用をお見積もりします。最低契約期間も解約金もありません。",
    scenes: [
      "ソフトやAIのことを聞ける人が、社内にいない",
      "作ったツールを、使いながら少しずつ直したい",
      "パソコンやWi-Fiの調子が悪い時、まず見てほしい",
    ],
    itemsTitle: "お任せいただけること",
    items: ["日々のIT・AI活用相談", "業務ツールの制作・改善・自動化", "ホームページや予約画面の更新", "稼働維持・バックアップ", "パソコン・Wi-Fiの初期切り分け"],
    note: "お見積もりにご納得いただいてから開始し、事前のご相談なしに追加費用が発生することはありません。サーバー代やAIの利用料などの外部サービス費用のみ別途実費となります（導入前に目安をご案内します）。",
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
    lead: "ホームページが必要な方には、1枚もののLPや会社案内のサイトもお作りします。",
    scenes: ["会社のページがなく、紹介された時に見せる先がない", "何年も前に作ったまま、中身が古くなっている"],
    items: ["LP（1枚のページ）", "会社案内のサイト"],
    note: "顧問契約なしでも単発でお受けします。名刺代わりのシンプルな1ページサイトから複数ページの会社案内まで、載せる内容とご予算に合わせてお見積もりします。",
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
  { q: "何から始めればよいでしょうか？", a: "まずは現在のお悩みをお聞かせください。初回のご相談・お見積もりは無料です。お困りの作業を短くお送りいただければ、そこから一緒に整理します。" },
  { q: "費用の目安を知りたいのですが、まだ内容が固まっていなくても相談できますか？", a: "はい、もちろんです。やりたいことが曖昧な段階や、ご予算に合うかだけ先に知りたい段階でも遠慮なくご相談ください。お話をうかがったうえで概算やお見積もりをご提示し、ご納得いただいてから着手します。事前のご相談なしに追加の費用を請求することはありません。" },
  { q: "ツール制作やホームページ制作を、単発で1つだけでも依頼できますか？", a: "はい、ご依頼いただけます。月々の顧問契約なしでも、業務ツール1つ・ホームページ1本から単発でお受けしています。公開後の運用・管理も、自社で管理されるか、ALPACAにお任せいただくかをお選びいただけます。" },
  { q: "月々のIT顧問は、途中で解約したり内容を見直したりできますか？", a: "はい、可能です。最低契約期間も解約金もありません。業務の落ち着き具合に合わせて月単位で見直し・終了ができ、終了を希望される月の前月末日までにご連絡いただければいつでも解約できます。" },
  { q: "パソコンが苦手なスタッフでも使えますか？", a: "はい、大丈夫です。現場の皆さまが無理なく使いこなせるまで、操作方法も丁寧にご案内します。" },
  { q: "パソコンやWi-Fiの調子が悪い時も相談できますか？", a: "月々のIT顧問をご契約中であれば、まずは状況をうかがい、原因の切り分けまで一緒に行います。機器の修理や部品交換、大がかりな配線が必要な場合は、地元の専門業者様におつなぎします。" },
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
