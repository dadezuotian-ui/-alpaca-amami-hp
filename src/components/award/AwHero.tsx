/* eslint-disable @next/next/no-img-element */

/**
 * 一番上（2026-12-12 決定版）。
 * 画像生成のメインビジュアル（PC 横長 1672×941／スマホ縦長 941×1672）をそのまま使い、
 * 検索・読み上げ用の見出しを裏に置き、黄色い相談ボタンの位置に押せるリンクを重ねる。
 */
export default function AwHero() {
  return (
    <section className="fvimg" aria-labelledby="fv-h">
      <h1 className="aw-sr" id="fv-h">
        ITのこと、まるごと。
      </h1>
      <p className="aw-sr">日々のIT相談から、御社専用のツール作りまで。</p>
      <div className="fvimg__stage">
        <picture className="fvimg__pic">
          <source
            media="(max-width: 900px) and (orientation: portrait)"
            srcSet="/images/fv-sp.webp"
            width={941}
            height={1672}
          />
          <img
            src="/images/fv-pc.webp"
            width={1672}
            height={941}
            alt="ノートパソコンを抱えて歩く女性と、「ITのこと、まるごと。日々のIT相談から、御社専用のツール作りまで。」の文字"
            fetchPriority="high"
          />
        </picture>
        <a href="#contact" className="fvimg__cta">
          <span className="aw-sr">まずは無料で相談する</span>
        </a>
      </div>
    </section>
  );
}

