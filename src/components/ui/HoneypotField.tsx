/**
 * ボットよけの隠し入力欄（honeypot）。
 * 人間には見えず、タブでも届かず、ブラウザの自動入力も効かない。
 * 値が入って届いたらサーバー側（/api/contact）が「ボット」と判断して何も送らない。
 */
export default function HoneypotField() {
  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}
    >
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** フォームから隠し欄の値を読む（送信時に body へ含める用） */
export function readHoneypot(form: HTMLFormElement): string {
  const el = form.elements.namedItem("website");
  return el instanceof HTMLInputElement ? el.value : "";
}
