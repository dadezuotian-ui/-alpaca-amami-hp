/**
 * ホームページのデザイン見本（架空のお店10本）の一覧。トップの見本欄と「作れるもの」05のリンクが使う。
 * hp / hs は public/images/samples/full/<slug>-pc.webp（幅880）・-sp.webp（幅360）の高さ（px）。画面写真を撮り直したら合わせる
 */
export const SAMPLES = [
  { slug: "isago", k: "宿", name: "isago", hp: 4013, hs: 5819 },
  { slug: "kuroto", k: "パン屋", name: "黒糖のパン屋 くろと", hp: 3393, hs: 6429 },
  { slug: "yuigi", k: "工務店", name: "結木工務店", hp: 4305, hs: 5845 },
  { slug: "soyo", k: "美容室", name: "hair room soyo", hp: 5592, hs: 10086 },
  { slug: "kamado", k: "食堂", name: "島の食堂 かまど", hp: 5378, hs: 8532 },
  { slug: "kaiji", k: "ダイビング", name: "KAIJI DIVE", hp: 6509, hs: 11418 },
  { slug: "yururi", k: "整骨院", name: "ゆるり整骨院", hp: 6423, hs: 10574 },
  { slug: "minato", k: "税理士事務所", name: "みなと税理士事務所", hp: 8296, hs: 11170 },
  { slug: "hinata", k: "農園", name: "ひなた農園", hp: 6984, hs: 11010 },
  { slug: "kuguri", k: "工房", name: "泥染め工房 くぐり", hp: 5705, hs: 8716 },
] as const;
