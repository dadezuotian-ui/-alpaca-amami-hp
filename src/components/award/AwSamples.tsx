import type React from "react";
import { jp } from "./jp";
import AwShowcase from "./AwShowcase";

/** 進め方を4つの箱で1画面に並べる */
function FlowBoxes({ title, steps }: { title: string; steps: { t: string; d: string }[] }) {
  return (
    <div className="bx bx--tight">
      <div className="bx-h">
        <p className="bx-h__k">
          <i />
          {title}
        </p>
        <h3 className="bx-h__t">
          <span className="aw-nb">頼んでから公開まで、</span>
          <span className="aw-nb">この順で進めます。</span>
        </h3>
      </div>
      <ol className="bx-flow">
        {steps.map((m, i) => (
          <li key={m.t}>
            <span className="bx-flow__n">{String(i + 1).padStart(2, "0")}</span>
            <b>{m.t}</b>
            <span className="bx-flow__d">{m.d}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** ホームページのデザイン見本（架空のお店10本）。画面を押すと、実際に動く見本のページが開く */
export default function AwSamples({ flow, head }: { flow: { t: string; d: string }[]; head: React.ReactNode }) {
  return (
    <>
      <AwShowcase
        head={
          <>
            {head}
            <p className="aw-smp__lead">{jp("ホームページが必要な方向けの、デザイン見本10本です。奄美のお店を想定して作りました。")}</p>
          </>
        }
      />
      <p className="aw-smp__fine">※ 掲載している店舗名・文章はすべて架空のもので、写真はAIで生成しています。実際の制作では、ご用意いただいた写真を加工・調整して使います。</p>
      {/* 見本を見た流れで、頼んだ時の進め方まで読めるように */}
      <div className="aw-smp__flow">
        <FlowBoxes title="ホームページ制作の進め方" steps={flow} />
      </div>
    </>
  );
}
