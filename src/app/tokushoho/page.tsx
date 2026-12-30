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

// 2026-12-30 経営方針の変更: 金額表は載せず、個別お見積もりに統一（外部サービスの実費は別）。
// 支払時期・変更・解約は、12/11 の「IT顧問（業務委託）基本契約書」に合わせている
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
    <LegalShell title="特定商取引法に基づく表記" dates={["最終更新日：2026年12月30日"]}>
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
        <Row label="販売価格">
          <P>ご依頼の内容・規模・範囲に応じて個別にお見積もりいたします。</P>
          <P className="lg-note">※ 初回のご相談・お見積もりは無料です。作業着手前に必ずお見積書をご提示し、事前の合意なく追加費用が発生することはありません。</P>
        </Row>
        <Row label="商品代金以外の必要料金">
          <Ul
            items={[
              "消費税",
              "銀行振込手数料（お客様負担）",
              "サーバー代やAIサービスの利用料などの外部サービス費用は、どのご依頼でも別途実費をご負担いただきます（導入前に内容と金額の目安をご案内します）",
              "ALPACAは奄美大島が拠点のため、遠方へ伺う場合は交通費を別途ご負担いただいております（事前にご案内します）。",
            ]}
          />
        </Row>
        <Row label="支払方法">銀行振込</Row>
        <Row label="支払時期">
          <Ul
            items={[
              "月々の伴走（IT顧問・運用管理）：毎月末日に締めて請求書をお送りし、翌月末日までにお支払いいただきます。",
              "単発の制作（業務ツール制作・ホームページ制作・システム開発など）：契約時に着手金として50%、納品時に残金50%をお支払いいただきます（お見積もり時に別途取り決めた場合はその内容に準じます）。",
            ]}
          />
        </Row>
        <Row label="役務の提供時期">
          <Ul items={["月々の伴走（IT顧問・運用管理）：契約成立後、取り決めた開始日から提供します。", "単発の制作：契約成立後、合意した納期に応じて提供します。"]} />
        </Row>
        <Row label="キャンセル・解約・返金">
          <P className="lg-sub">月々の伴走（IT顧問・運用管理）</P>
          <Ul
            items={[
              "最低契約期間は設けておりません。月単位で内容の見直しや解約ができ、解約金はかかりません。",
              "内容の変更・解約は、変更・終了を希望する月の前月末日までに、メール・チャット・書面のいずれかでご連絡ください（例：6月末で解約する場合は、5月末日までにご連絡ください）。",
              "お支払い済みの月額料金は返金できません。",
            ]}
          />
          <P className="lg-sub">単発の制作（業務ツール制作・ホームページ制作・システム開発など）</P>
          <Ul
            items={[
              "作業着手前の解約は、お支払い済みの料金・着手金を全額返金します（振込手数料を除く）。",
              "作業着手後の解約は、進捗に応じたキャンセル料を申し受けます（金額は双方で確認のうえ決定します）。",
            ]}
          />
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
