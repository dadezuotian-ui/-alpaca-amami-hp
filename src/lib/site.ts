/**
 * ALPACA サイト全体で参照する設定値（連絡先・URL・SNS）。
 * 連絡先や SNS ハンドルが変わったらこの1ファイルを編集すれば全ページに反映される。
 */
export const SITE = {
  name: "ALPACA",
  url: "https://alpaca-amami.com",
  // 題名・説明・共有画像の説明（トップと全ページ共通の初期値）。キャッチコピーの正は facts/business.md「立ち位置・看板」
  title: "ALPACA | ITのこと、まるごと。奄美大島のIT顧問",
  description:
    "日々のIT相談から、御社専用のツール作りまで。領収書の読み取り、見積書・請求書づくり、LINE予約の取り込み、紙やExcelの台帳の画面化、毎朝のチェックの自動化など、紙と手作業を減らすツールを作ります。お試し5万円、相談・保守プラン月5万円（税別）。鹿児島県奄美市のALPACA。",
  ogAlt: "ITのこと、まるごと。日々のIT相談から、御社専用のツール作りまで。ALPACA",
  address: "鹿児島県奄美市有屋町",
  contact: {
    tel: "080-2790-6757",
    telHref: "tel:08027906757",
    email: "alpaca.amami@gmail.com",
    emailHref: "mailto:alpaca.amami@gmail.com",
    instagramHandle: "@alpaca_amami",
    instagramUrl: "https://instagram.com/alpaca_amami",
  },
} as const;
