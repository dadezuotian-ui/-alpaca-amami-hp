import { NextResponse } from "next/server";
import { isValidEmail } from "@/lib/email";

// ---- 入力の上限 ----
const MAX_BODY_BYTES = 20 * 1024; // リクエストボディ全体（20KB）
const MAX_NAME = 100;
const MAX_EMAIL = 254; // RFC の上限
const MAX_MESSAGE = 5000;

// ---- IP ごとの簡易回数制限 ----
// 本命の外壁は Cloudflare WAF Rate Limit。ここはその手前に置く簡易の保険。
// Workers ではインスタンスごとにメモリが別なので、厳密な上限にはならない。
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10分
const RATE_MAX = 5; // 10分あたり5回まで
const RATE_MAP_MAX_ENTRIES = 5000;
const hits = new Map<string, number[]>();

function clientIp(req: Request): string {
  const cf = req.headers.get("cf-connecting-ip")?.trim();
  if (cf) return cf;
  const xff = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return xff || "unknown";
}

/** 超過していれば true。超過していなければ今回の1回を数えて false。 */
function isRateLimited(ip: string, now = Date.now()): boolean {
  if (hits.size > RATE_MAP_MAX_ENTRIES) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key);
    }
    // それでも多すぎる時は古い順に捨てる（メモリを際限なく使わないため）
    while (hits.size > RATE_MAP_MAX_ENTRIES) {
      const oldest = hits.keys().next().value;
      if (oldest === undefined) break;
      hits.delete(oldest);
    }
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function POST(req: Request) {
  try {
    // 大きすぎるボディは読む前に弾く（申告サイズ）→ 読んだ後にも実サイズを確認する
    const declared = Number(req.headers.get("content-length") ?? "0");
    if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });
    }
    const raw = await req.text();
    if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });
    }

    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return NextResponse.json({ ok: false, error: "invalid_payload" }, { status: 400 });
    }
    if (typeof body !== "object" || body === null) {
      return NextResponse.json({ ok: false, error: "invalid_payload" }, { status: 400 });
    }
    const { name, email, message, website } = body as Record<string, unknown>;

    // ボットよけ（honeypot）：人間には見えない欄に値が入っていたらボット。
    // Resend は呼ばず、成功したように見せて終わる（ボットに失敗を学習させない）。
    if (website !== undefined && website !== null && website !== "") {
      return NextResponse.json({ ok: true });
    }

    if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
      return NextResponse.json({ ok: false, error: "invalid_payload" }, { status: 400 });
    }
    if (!name.trim() || !email.trim() || !message.trim()) {
      return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
    }
    if (name.length > MAX_NAME || email.length > MAX_EMAIL || message.length > MAX_MESSAGE) {
      return NextResponse.json({ ok: false, error: "too_long" }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
    }

    if (isRateLimited(clientIp(req))) {
      return NextResponse.json(
        {
          ok: false,
          error: "rate_limited",
          message: "短い時間にたくさん送信されたため、いったん受付を止めています。10分ほどおいてから、もう一度お試しください。",
        },
        { status: 429, headers: { "Retry-After": String(RATE_WINDOW_MS / 1000) } },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
    }

    const from = process.env.RESEND_FROM ?? "ALPACA HP <onboarding@resend.dev>";
    const to = process.env.CONTACT_TO ?? "alpaca.amami@gmail.com";
    const subjectName = name.replace(/[\r\n]+/g, " ").trim();

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: `【ALPACA HP お問い合わせ】${subjectName} 様`,
        text: `お名前（会社名）: ${name}\nメールアドレス: ${email}\n\nご相談の内容:\n${message}`,
      }),
    });

    if (!res.ok) {
      // Resend の生応答はサーバーログにだけ残し、お客様側には返さない
      const detail = await res.text().catch(() => "");
      console.error("[contact] resend_failed", res.status, detail);
      return NextResponse.json({ ok: false, error: "resend_failed" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact] unexpected_error", e);
    return NextResponse.json({ ok: false, error: "server_error" }, { status: 500 });
  }
}
