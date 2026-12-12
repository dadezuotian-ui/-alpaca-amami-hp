/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type React from "react";
import { jp } from "./jp";
import { SAMPLES } from "./samples";

/**
 * 「たとえば、こんなものが作れます」6カード＋対応できる連携のタグ（2026-12-11 新構成）
 * 画像は public/images/showcase/（架空のデータで動かした制作例の画面）
 */

const IMG = "/images/showcase/";

function Shot({ src, w, h, alt, tag, className = "" }: { src: string; w: number; h: number; alt: string; tag?: string; className?: string }) {
  return (
    <figure className={`mk-shot ${className}`}>
      <img src={`${IMG}${src}.webp`} width={w} height={h} alt={alt} loading="lazy" decoding="async" />
      {tag && <figcaption>{tag}</figcaption>}
    </figure>
  );
}

type Card = {
  n: string;
  title: string;
  lead: string;
  points: string[];
  cap: string;
  media: React.ReactNode;
  extra?: React.ReactNode;
};

const CARDS: Card[] = [
  {
    n: "01",
    title: "領収書の読み取りと、見積書・請求書づくり",
    lead: "領収書はスマホで撮るだけで読み取ります。見積書や請求書は画面で作れます。今月の経費や利益は、AIにチャットで聞けば答えてくれます。",
    points: ["領収書のAI読み取り", "見積書・請求書の作成", "AIチャット"],
    cap: "画面：領収書の読み取り／見積書の作成／AIチャット（架空の会社とデータ）",
    media: (
      <div className="mk-m mk-m--phones">
        <Shot src="example_receipt_ocr" w={780} h={1688} alt="領収書をAIが読み取る画面" className="mk-shot--ph" />
        <Shot src="example_estimate" w={780} h={1688} alt="見積書を作る画面" className="mk-shot--ph" />
        <Shot src="example_ai_chat" w={780} h={1688} alt="AIチャットで経費や利益を聞く画面" className="mk-shot--ph" />
      </div>
    ),
  },
  {
    n: "02",
    title: "LINE予約・注文メールの自動取り込み",
    lead: "LINEやメール、予約サイトに散らばった予約と注文を、1つの画面にまとめます。入力し直す手間と見落としが減ります。",
    points: ["LINE・Gmailから自動で集約", "予定表に自動で反映", "対応待ちを一覧で確認"],
    cap: "画面：注文の取り込み（農園）／予約カレンダー（宿）（架空のデータ）",
    media: (
      <div className="mk-m mk-m--duo">
        <Shot src="demo_farm_pc" w={1280} h={800} alt="LINEやネットショップからの注文をまとめた画面" className="mk-shot--a" tag="注文を集約" />
        <Shot src="demo_stay_pc" w={1280} h={800} alt="予約サイトの予約をまとめた予約カレンダー" className="mk-shot--b" tag="予約を集約" />
      </div>
    ),
  },
  {
    n: "03",
    title: "紙やExcelを、御社専用の管理画面に",
    lead: "今の紙やExcelのやり方に合わせて、その会社だけの管理画面を作ります。スマホでも見られます。",
    points: ["建設", "宿泊", "整備", "農業", "畜産"],
    cap: "画面：建設・宿泊・整備・農業・畜産のデモ（架空のデータ）",
    media: (
      <div className="mk-m mk-m--five">
        <Shot src="demo_site_schedule_pc" w={1280} h={800} alt="建設の工程表画面" tag="建設" className="mk-g1" />
        <Shot src="demo_stay_dashboard_pc" w={1280} h={800} alt="宿泊の管理画面" tag="宿泊" className="mk-g2" />
        <Shot src="demo_garage_inspections_pc" w={1280} h={800} alt="整備の車検期日管理画面" tag="整備" className="mk-g3" />
        <Shot src="demo_farm_inventory_pc" w={1280} h={800} alt="農業の在庫管理画面" tag="農業" className="mk-g4" />
        <Shot src="demo_gyusha_mobile" w={780} h={1688} alt="畜産の牛房管理（スマホ）" tag="畜産" className="mk-g5" />
      </div>
    ),
  },
  {
    n: "04",
    title: "毎朝のチェック・集計・通知を自動化",
    lead: "毎朝ひらいて確認していたものを、機械にやらせます。役所などが公開しているPDFや天気予報を取ってきて、期限が近いものや異常があれば知らせます。",
    points: ["PDF・天気予報の自動取得", "期限前のお知らせ", "異常があった時の通知"],
    cap: "画面：天気と期限のまとめ（建設）／車検の期限（整備）／異常のお知らせ（畜産）（架空のデータ）",
    media: (
      <div className="mk-m mk-m--mix">
        <Shot src="demo_site_pc" w={1280} h={800} alt="天気の警告と期限間近が出る建設のダッシュボード" className="mk-shot--a" tag="天気・期限" />
        <Shot src="demo_garage_pc" w={1280} h={800} alt="車検期限のお知らせが出る整備のダッシュボード" className="mk-shot--b" tag="期限前のお知らせ" />
        <Shot src="demo_gyusha_pens_mobile" w={780} h={1688} alt="出荷できない牛房の異常が出る畜産の画面" className="mk-shot--ph mk-shot--c" tag="異常通知" />
      </div>
    ),
  },
  {
    n: "05",
    title: "広告・SNSの数字まとめと、必要なページ更新",
    lead: "Instagram・Facebookの広告やSNSの数字を、1つの画面で見られるようにまとめます。ホームページは、更新が必要なページだけ直せます。新しく作ることもできます。",
    points: ["広告・SNSの数字の集計", "必要なページの更新", "デザイン見本10本"],
    cap: "画面：ホームページのデザイン見本（架空の店・写真はAIで生成）",
    media: (
      <div className="mk-m mk-m--hp">
        <Shot src="sample_hp_01" w={1280} h={762} alt="工務店のホームページ見本" className="mk-shot--a" />
        <Shot src="sample_hp_02" w={1280} h={762} alt="宿のホームページ見本" className="mk-shot--b" />
        <Shot src="sample_hp_03" w={1280} h={762} alt="食堂のホームページ見本" className="mk-shot--c" />
      </div>
    ),
    extra: (
      <div className="mk-samples">
        <p className="mk-samples__k">
          デザイン見本（必要な方向け）<span>10業種</span>
        </p>
        <ul>
          {SAMPLES.map(({ slug, k }) => (
            <li key={slug}>
              <Link href={`/samples/${slug}`}>{k}</Link>
            </li>
          ))}
        </ul>
        <a href="#samples" className="mk-samples__all">
          見本をまとめて見る
        </a>
      </div>
    ),
  },
  {
    n: "06",
    title: "社内のIT・AIの相談窓口",
    lead: "AIの使い方、ソフトの選び方や設定など、まず聞いてください。改善プランと相談・保守プランのお客さんは、パソコンやWi-Fiの不調も一緒に見ます。",
    points: ["AIの使い方のご説明", "ソフト・サービスの相談", "パソコン・Wi-Fiの不調の確認"],
    cap: "相談の例（イメージ）",
    media: (
      <div className="mk-m mk-m--ask">
        <p className="mk-ask mk-ask--q">AIって、うちの仕事でどう使えるの？</p>
        <p className="mk-ask mk-ask--q mk-ask--r">このソフト、設定はどうすればいい？</p>
        <p className="mk-ask mk-ask--q">事務所のWi-Fiが、急につながらない</p>
        <p className="mk-ask mk-ask--a">まず原因を一緒に確認します。修理や配線が要る時は、地元の業者さんにおつなぎします。</p>
      </div>
    ),
  },
];

const TAGS = [
  "LINE連携（予約・通知）",
  "Gmailの自動取り込み",
  "Googleドライブ同期",
  "書類・レシートのAI読み取り",
  "スマホのホーム画面から使えるアプリ",
  "天気予報などのデータ取得",
  "Instagram・Facebook広告とSNSの集計",
  "自動バックアップ・監視",
  "音声でのお知らせ",
];

export default function AwMakes() {
  return (
    <>
      <ol className="mk-grid">
        {CARDS.map((c) => (
          <li key={c.n} className="mk-card" data-rise>
            <span className="aw-rule" data-line aria-hidden="true" />
            <div className="mk-card__media">{c.media}</div>
            {c.cap && <p className="mk-card__cap">{c.cap}</p>}
            <div className="mk-card__body">
              <p className="mk-card__n" aria-hidden="true">
                {c.n}
              </p>
              <h3 className="mk-card__t">{jp(c.title)}</h3>
              <p className="mk-card__d">{jp(c.lead)}</p>
              <ul className="mk-card__pts">
                {c.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {c.extra}
            </div>
          </li>
        ))}
      </ol>

      <div className="mk-tags" data-rise>
        <p className="mk-tags__k">対応できる連携・機能</p>
        <ul>
          {TAGS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
