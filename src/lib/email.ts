// 問い合わせのメールアドレス検証。画面（AwForm）と /api/contact で同じ物を使う。
// 返信できない形（ドットの連続、@ の直前やドメインの端のドット・ハイフン、ドットの無いドメインなど）は通さない
const LOCAL = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~.-]+$/;
const LABEL = /^[\p{L}\p{M}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?$/u;
const TLD = /^(?:\p{L}[\p{L}\p{M}]+|xn--[A-Za-z0-9-]+)$/u;

export function isValidEmail(value: string): boolean {
  if (value.length > 254 || value.includes("..")) return false;
  const parts = value.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (local.length > 64 || !LOCAL.test(local) || local.startsWith(".") || local.endsWith(".")) return false;
  const labels = domain.split(".");
  return labels.length >= 2 && labels.every((l) => LABEL.test(l)) && TLD.test(labels[labels.length - 1]);
}
