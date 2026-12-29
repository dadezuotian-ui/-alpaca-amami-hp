"use client";

import { useRef, useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";
import { isValidEmail } from "@/lib/email";
import HoneypotField, { readHoneypot } from "@/components/ui/HoneypotField";

type Status = "idle" | "sending" | "done" | "error";

/** 問い合わせフォーム（送り先は /api/contact）。文字数の上限は API 側（名前100・メール200・本文5000）より少し手前で止める */
export default function AwForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [err, setErr] = useState("");
  const emailRef = useRef<HTMLInputElement>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("idle");
      setErr("お名前・メールアドレス・ご相談の内容をご入力ください。");
      return;
    }
    if (emailRef.current?.validity.typeMismatch || !isValidEmail(form.email.trim())) {
      setStatus("idle");
      setErr("メールアドレスの形式をご確認ください。");
      return;
    }
    setErr("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          website: readHoneypot(e.currentTarget),
          message: `[トップページからのお問い合わせ]\n\n${form.message}`,
        }),
      });
      if (res.status === 429) {
        // 短い時間に何度も送った時（回数制限）
        setStatus("idle");
        setErr("短い時間にたくさん送信されたため、いったん受付を止めています。10分ほどおいてから、もう一度お試しください。");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <p className="aw-form__done" role="status">
        送信しました。折り返しご連絡します。
      </p>
    );
  }

  return (
    <form className="aw-form" onSubmit={onSubmit} noValidate data-rise>
      <HoneypotField />
      <label className="aw-form__f">
        <span className="aw-form__l">お名前（会社名）</span>
        <input
          className="aw-form__i"
          type="text"
          autoComplete="name"
          placeholder="山田 太郎（山田商店）"
          maxLength={100}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </label>
      <label className="aw-form__f">
        <span className="aw-form__l">メールアドレス</span>
        <input
          ref={emailRef}
          className="aw-form__i"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="taro@example.com"
          maxLength={200}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </label>
      <label className="aw-form__f">
        <span className="aw-form__l">ご相談の内容</span>
        <textarea
          className="aw-form__i aw-form__ta"
          rows={4}
          placeholder="例：見積書作りに毎週半日かかっている"
          maxLength={4000}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </label>
      {err && (
        <p className="aw-form__err" role="alert">
          {err}
        </p>
      )}
      {status === "error" && (
        <p className="aw-form__err" role="alert">
          送信できませんでした。お手数ですが {SITE.contact.email} か {SITE.contact.tel} へご連絡ください。
        </p>
      )}
      <button type="submit" className="aw-btn aw-btn--paper aw-form__send" disabled={status === "sending"}>
        <span>{status === "sending" ? "送信しています" : "送信する"}</span>
        <svg className="aw-arrow" viewBox="0 0 20 12" aria-hidden="true">
          <path d="M0 6h18M13 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
    </form>
  );
}
