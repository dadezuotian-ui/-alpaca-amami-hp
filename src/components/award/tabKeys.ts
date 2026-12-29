import type { KeyboardEvent } from "react";

/** タブの並びで左右キーを押した時に、隣のタブを選んでフォーカスも移す（端は反対側へ回る） */
export function onTabKey(e: KeyboardEvent<HTMLElement>, i: number, count: number, pick: (i: number) => void) {
  // Alt+←（戻る）などのブラウザの操作は邪魔しない
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
  if (!step) return;
  e.preventDefault();
  const next = (i + step + count) % count;
  pick(next);
  e.currentTarget.parentElement?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus({ preventScroll: true });
}
