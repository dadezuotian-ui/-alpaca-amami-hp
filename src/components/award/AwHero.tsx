/* eslint-disable @next/next/no-img-element */

/**
 * 一番上（2026-12-12）。正式なキャッチコピー「ITのこと、まるごと。」と、
 * チラシと同じ一行「日々のIT相談から、御社専用のツール作りまで。」を文字で組み、
 * 右に制作例の画面（架空データ）を置く。
 * 動き: AwMotion が data-hero（meta / chunk / lead）を順に出す
 */
export default function AwHero() {
  return (
    <section className="hv" aria-labelledby="hv-h">
      <div className="aw-wrap hv__in">
        <div className="hv__copy">
          <p className="hv__k" data-hero="meta">
            IT顧問
            <i aria-hidden="true" />
            奄美大島
          </p>
          <h1 className="hv__t" id="hv-h">
            <span className="hv__line">
              <span data-hero="chunk">ITのこと、</span>
            </span>
            <span className="hv__line">
              <span data-hero="chunk" className="hv__em">
                まるごと。
              </span>
            </span>
          </h1>
          <p className="hv__s" data-hero="lead">
            <span className="aw-nb">日々のIT相談から、</span>
            <span className="aw-nb">御社専用のツール作りまで。</span>
          </p>
          <div className="hv__cta" data-hero="lead">
            <a href="#contact" className="aw-btn hv__btn">
              <span>まずは無料で相談する</span>
              <svg className="aw-arrow" viewBox="0 0 20 12" aria-hidden="true">
                <path d="M0 6h18M13 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </a>
            <a href="#work" className="aw-link">
              作れるものを見る
            </a>
          </div>
        </div>

        <figure className="hv__fig" data-hero="lead">
          <div className="hv__screens">
            <span className="hv__pc">
              <img src="/images/showcase/demo_stay_pc.webp" width={1280} height={800} alt="宿の予約を1つにまとめた予約カレンダーの画面" fetchPriority="high" />
            </span>
            <span className="hv__ph">
              <img src="/images/showcase/example_home.webp" width={780} height={1688} alt="今月の収支と未処理の領収書が出るスマホの画面" />
            </span>
          </div>
          <figcaption>制作例の画面です。会社名とデータは架空のものです。</figcaption>
        </figure>
      </div>
    </section>
  );
}
