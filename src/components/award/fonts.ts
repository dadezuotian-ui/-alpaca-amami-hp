/**
 * トップの書体。全部ブラウザが Google Fonts から読む（page.tsx の link）。
 * next/font で持つとビルドの時に取りに行き、Vercel で時間切れが続いて本番の書き出しが落ちた（2026-10-06）。
 * 書体の名前は .aw-jpf（aw.css）で --aw-mincho / --aw-gothic / --aw-mono / --aw-hand に入れる。
 * 2026-12-13: トップに英語の手書き見出し（Permanent Marker）を戻した。法務ページは JP_FONTS_HREF（手書きなし）のまま
 */
const BASE =
  "family=Shippori+Mincho+B1:wght@600;800&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500";

export const JP_FONTS_HREF = `https://fonts.googleapis.com/css2?${BASE}&display=swap`;
export const TOP_FONTS_HREF = `https://fonts.googleapis.com/css2?${BASE}&family=Permanent+Marker&display=swap`;

// 見出し: しっぽり明朝 B1／本文: Zen角ゴシック New／数字: IBM Plex Mono／英語の手書き: Permanent Marker
export const mincho = { variable: "aw-jpf" };
export const gothic = { variable: "aw-jpf" };
export const mono = { variable: "aw-jpf" };
