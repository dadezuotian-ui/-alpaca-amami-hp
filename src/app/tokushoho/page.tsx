import Link from "next/link";
import type { ReactNode } from "react";
import LegalShell, { P, Ul } from "@/components/legal/LegalShell";
import { jp } from "@/components/award/jp";
import { pageMeta } from "@/lib/meta";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "特定商取引法に基づく表記",
  description: "ALPACAの特定商取引法に基づく表記。販売事業者・所在地・料金・支払方法・解約条件などを明示しています。",
  path: "/tokushoho",
});

// 料金の正は facts/business.md（2026-12-16 確定の3プラン・すべて税別・外部サービスの実費は別）。
// 支払時期・プラン変更・解約は、12/11 の「IT顧問（業務委託）基本契約書」「お試しご確認書」に合わせている
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="lg-row">
      <dt>{jp(label)}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export default function TokushohoPage() {
  return (
    <LegalShell title="特定商取引法に基づく表記" dates={["最終更新日：2026年12月16日"]}>
      <dl className="lg-rows">
        <Row label="販売事業者名">ALPACA</Row>
        <Row label="運営責任者">作田 大地（さくだ だいち）</Row>
        <Row label="所在地">{SITE.address}</Row>
        <Row label="電話番号">
          <p>
            <a href={SITE.contact.telHref} suppressHydrationWarning>
              {SITE.contact.tel}
            </a>
          </p>
          <P className="lg-note">※ お問い合わせはメール・お電話で承っております（電話の受付時間：平日 9:00〜18:00）。</P>
        </Row>
        <Row label="メールアドレス">
          <a href={SITE.contact.emailHref}>{SITE.contact.email}</a>
        </Row>
        <Row label="販売価格（すべて税別）">
          <Ul
            items={[
              "Smallプラン：月3万円",
              "Teamプラン：月7万円",
              "Companyプラン：月15万円〜",
              "まずはお試し（1か月・初回1回限り）：3万円",
              "システム維持（ALPACAにサーバー・データの管理を任せる場合）：Small向け 月1.5万円／Team向け 月3万円／Company向け 月5万円〜",
              "ツール制作（単発）：25万円〜",
              "ホームページ制作（単発）：25万円〜",
              "大規模システム開発（予約・受発注・在庫など、大きなシステム）：お見積もり",
              "移行作業（自社の環境への移行をALPACAが行う場合）：お見積もり",
            ]}
          />
          <P className="lg-note">※ Smallプラン・Teamプラン・Companyプランの人数は目安です。複数店舗や業務内容に合わせて、お話をうかがったうえでご案内します。Companyプラン・システム維持のCompany向けの金額も、お話をうかがったうえで個別にお見積もりします。</P>
          <P className="lg-note">※ 初期費用はかかりません。サーバー・データを自社で管理される場合、システム維持は不要です。</P>
          <P className="lg-note">※ 単発のツール制作・ホームページ制作・大規模システム開発、および移行作業の金額は、ご要望をうかがった後のお見積もりで確定します。</P>
        </Row>
        <Row label="商品代金以外の必要料金">
          <Ul
            items={[
              "消費税",
              "銀行振込手数料（お客様負担）",
              "サーバー代やAIサービスの利用料などの外部サービス費用は、どのプラン・ご依頼でも別途実費をご負担いただきます（導入前に内容と金額の目安をご案内します）",
              "ALPACAは奄美大島が拠点のため、遠方へ伺う場合は交通費を別途ご負担いただいております（事前にご案内します）。",
            ]}
          />
        </Row>
        <Row label="支払方法">銀行振込</Row>
        <Row label="支払時期">
          <Ul
            items={[
              "まずはお試し：開始時、または月末締め・翌月末払い（開始前のご確認書で取り決めます）。",
              "Smallプラン、Teamプラン、Companyプラン、システム維持：毎月末日に締めて請求書をお送りし、翌月末日までにお支払いいただきます。",
              "単発のツール制作・ホームページ制作・システム開発：契約時に着手金として50%、納品時に残金50%をお支払いいただきます。",
              "移行作業：お見積もりの際に、支払時期を取り決めます。",
            ]}
          />
        </Row>
        <Row label="役務の提供時期">
          <Ul items={["まずはお試し、月額のプラン：契約成立後、取り決めた開始日から提供します。", "単発のツール制作・ホームページ制作・システム開発、移行作業：契約後、合意した納期に応じて提供します。"]} />
        </Row>
        <Row label="キャンセル・解約・返金">
          <P className="lg-sub">月額のプラン（Smallプラン、Teamプラン、Companyプラン、システム維持）</P>
          <Ul
            items={[
              "最低契約期間は設けておりません。プランの変更も解約も、月単位でできます。解約金はかかりません。",
              "プランの変更・解約は、変更・終了を希望する月の前月末日までに、メール・チャット・書面のいずれかでご連絡ください（例：6月末で解約する場合は、5月末日までにご連絡ください）。",
              "お支払い済みの月額料金は返金できません。",
              "サーバー・データを自社で管理される場合、システム維持は不要です。自社の環境への移行作業をALPACAが行う場合は、別途、移行作業費（お見積もり）をいただきます。引き渡し後は、お客様ご自身で管理いただきます。",
            ]}
          />
          <P className="lg-sub">まずはお試し</P>
          <Ul
            items={[
              "1か月で終了します。自動で継続したり、追加でご請求したりすることはありません。",
              "サーバーで動かし続けるツールを使い続ける場合は、Teamプラン・Companyプラン、またはシステム維持へ移ります。使わない場合は運用を停止して利用終了となり、解約金や追加の買い切り費用はかかりません。",
            ]}
          />
          <P className="lg-sub">単発のツール制作・ホームページ制作・システム開発</P>
          <Ul items={["作業着手前の解約は、お支払い済みの着手金を全額返金します（振込手数料を除く）。", "作業着手後の解約は、進捗に応じたキャンセル料を申し受けます（金額は双方で確認のうえ決定します）。"]} />
        </Row>
        <Row label="不具合への対応">
          <P>納品物に不具合があった場合は、ご連絡ください。対応の内容は、見積書・契約書の取り決めに沿ってご案内します。</P>
        </Row>
        <Row label="個人情報の取り扱い">
          <p>
            <Link href="/privacy">プライバシーポリシー</Link>
            に準じます。
          </p>
        </Row>
      </dl>
    </LegalShell>
  );
}
