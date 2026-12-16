import type { Metadata } from "next";
import { notFound } from "next/navigation";

// 旧方針の実績ページは非公開（2026-11-26）。戻す時は git の履歴からこのファイルを戻す
// 必ず 404 になるので、題名と robots は not-found.tsx と同じにする（無いと layout の題名と index, follow が残る・2026-12-16）
export const metadata: Metadata = {
  title: "ページが見つかりませんでした",
  robots: null,
};

export default function WorkPage(): never {
  notFound();
}
