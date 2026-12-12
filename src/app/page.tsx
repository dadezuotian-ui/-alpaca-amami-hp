import type { Metadata } from "next";
import "@/components/award/aw.css";
import "@/components/award/awnew.css";
import { JP_FONTS_HREF } from "@/components/award/fonts";
import { jp } from "@/components/award/jp";
import AwHeader from "@/components/award/AwHeader";
import AwMotion from "@/components/award/AwMotion";
import AwFaq from "@/components/award/AwFaq";
import AwForm from "@/components/award/AwForm";
import AwSamples from "@/components/award/AwSamples";
import AwMakes from "@/components/award/AwMakes";
import AwPricing from "@/components/award/AwPricing";
import AwHero from "@/components/award/AwHero";
import AwFoot from "@/components/award/AwFoot";
import { SITE } from "@/lib/site";

/**
 * ALPACA トップ（2026-12-11 新構成／2026-12-12 改修）
 * 一番上: 正式なキャッチコピー「ITのこと、まるごと。」（12/12 大地さん確認・facts/business.md「立ち位置・看板」）
 * その下: 「紙と手作業を減らす、御社専用のツールを作ります。」（12/11）→ 作れるもの6例 → デザイン見本 → 料金
 * 見た目は award-p2（生成り・墨・朱・明朝と罫線）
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
      <link rel="stylesheet" href={JP_FONTS_HREF} precedence="default" />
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

      {/* 一文: 何をする会社かを、先に言い切る */}
      <section className="nw-lead">
        <div className="aw-wrap">
          <p className="nw-lead__t" data-rise>
            <span className="aw-ph">紙と手作業を減らす、</span>
            <br />
            <span className="aw-ph">御社専用のツールを</span>
            <br />
            <span className="aw-ph">作ります。</span>
          </p>
          <p className="nw-lead__s" data-rise>
            {jp("領収書の整理や見積もりづくり、予約の取りまとめ、毎朝のチェックなど、紙やExcelでやってきた仕事を、会社のやり方に合わせたツールにします。毎日の作業の自動化も、AIの使い方の相談も、窓口はひとつです。")}
          </p>
        </div>
      </section>

      {/* 主役: 作れるもの6例 */}
      <section className="aw-sec aw-work" id="work" aria-labelledby="aw-work-h">
        <div className="aw-wrap">
          <SecHead
            n="01"
            id="aw-work-h"
            title={
              <>
                <span className="aw-nb">たとえば、</span>
                <span className="aw-nb">こんなものが作れます</span>
              </>
            }
          />
          <p className="mk-intro">{jp("制作例の画面です。会社名とデータは架空のものです。")}</p>
          <AwMakes />
        </div>
      </section>

      {/* ホームページのデザイン見本10本（必要な方向け・控えめに） */}
      <section className="aw-sec aw-samples" id="samples" aria-labelledby="aw-samples-h">
        <div className="aw-wrap">
          <AwSamples flow={FLOW_HP} head={<SecHead n="02" id="aw-samples-h" title={
                  <>
                    <span className="aw-nb">ホームページの</span>
                    <span className="aw-nb">デザイン見本</span>
                  </>
                } />} />
        </div>
      </section>

      {/* 料金 */}
      <section className="aw-sec aw-price" id="price" aria-labelledby="aw-price-h">
        <div className="aw-wrap">
          <SecHead n="03" id="aw-price-h" title="料金" />
          <p className="pr-lead">{jp("金額はすべて税別です。最低契約期間はなく、月ごとにプランを上げ下げできます。")}</p>
          <AwPricing />
        </div>
      </section>

      {/* ALPACAについて */}
      <section className="aw-sec aw-about" id="about" aria-labelledby="aw-about-h">
        <div className="aw-wrap aw-about__in">
          <div className="aw-about__markbox" aria-hidden="true">
            <div className="aw-about__mark" data-mark />
          </div>
          <div className="aw-about__body">
            <SecHead n="04" id="aw-about-h" title="ALPACAについて" />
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
          <SecHead n="05" id="aw-faq-h" title="よくある質問" />
          <AwFaq items={FAQS.map((f) => ({ key: f.q, q: jp(f.q), a: jp(f.a) }))} />
        </div>
      </section>

      {/* 問い合わせ */}
      <section className="aw-contact" id="contact" aria-labelledby="aw-contact-h">
        <div className="aw-wrap">
          <p className="aw-contact__n" aria-hidden="true">
            (06)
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
