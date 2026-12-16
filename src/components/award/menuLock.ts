/**
 * 目次メニューを開いている間、裏のページを動かさないための取り決め（2026-12-16）。
 * html に aw-menu-open を付け外しし、同時に "aw:menu" を投げる。
 * Lenis を使う側（AwMotion・SmoothScroll）は bindLenisToMenu で受けて stop()／start() する。
 * html の overflow: hidden だけでは、Lenis がホイールを受けて window.scrollTo で動かしてしまうため。
 */

const CLS = "aw-menu-open";
const EVT = "aw:menu";

export function isMenuOpen() {
  return document.documentElement.classList.contains(CLS);
}

/** 目次の開閉を html の印とイベントで知らせる。同じ状態なら何もしない */
export function setMenuOpen(open: boolean) {
  if (typeof document === "undefined") return;
  if (isMenuOpen() === open) return;
  document.documentElement.classList.toggle(CLS, open);
  window.dispatchEvent(new CustomEvent(EVT, { detail: open }));
}

/** Lenis を目次の開閉に合わせて止める・戻す。戻り値で受け付けをやめる */
export function bindLenisToMenu(lenis: { stop: () => void; start: () => void }) {
  const apply = () => (isMenuOpen() ? lenis.stop() : lenis.start());
  apply();
  window.addEventListener(EVT, apply);
  return () => window.removeEventListener(EVT, apply);
}
