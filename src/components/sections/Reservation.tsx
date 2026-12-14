"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/siteConfig";
import { FadeIn } from "../ui/FadeIn";
import { CheckIcon, LineIcon } from "../ui/Icons";
import { SectionHeading } from "../ui/SectionHeading";

type Status = "idle" | "sending" | "done" | "error";

const inputClass =
  "w-full rounded-xl border border-gold/40 bg-white px-4 py-3.5 text-base text-ink placeholder:text-ink-soft/50 transition-all duration-300 focus:border-rose focus:outline-none focus:ring-4 focus:ring-rose/15";

function Label({ htmlFor, children, required }: { htmlFor?: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 flex items-center gap-2 text-sm font-medium text-ink">
      {children}
      {required ? (
        <span className="rounded bg-rose px-1.5 py-0.5 text-[0.65rem] text-white">必須</span>
      ) : (
        <span className="rounded bg-gold-pale px-1.5 py-0.5 text-[0.65rem] text-ink-soft">任意</span>
      )}
    </label>
  );
}

export function Reservation() {
  const { reservation, contact } = siteConfig;
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      if (reservation.formEndpoint) {
        const res = await fetch(reservation.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } else {
        // 送信先が未設定の場合はデモ動作（送信完了画面のみ表示）
        await new Promise((r) => setTimeout(r, 900));
      }
      setStatus("done");
      document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="reservation" className="relative overflow-hidden bg-gradient-to-b from-cream to-rose-pale/40 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading en={reservation.en} title={reservation.title} lead={reservation.lead} />

        <FadeIn className="mt-14">
          <div className="rounded-[2rem] border border-gold/30 bg-ivory p-6 shadow-[0_30px_60px_-40px_rgba(58,51,46,0.45)] sm:p-12">
            {status === "done" ? (
              <div className="flex flex-col items-center py-10 text-center" role="status" aria-live="polite">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rose text-white shadow-[0_12px_30px_-10px_rgba(200,125,123,0.8)]">
                  <CheckIcon className="h-8 w-8" />
                </span>
                <p className="mt-6 font-en text-lg italic tracking-[0.2em] text-gold">Thank you</p>
                <h3 className="mt-2 whitespace-pre-line font-mincho text-xl leading-relaxed font-medium text-ink sm:text-2xl">
                  {reservation.thanksTitle}
                </h3>
                <p className="mt-5 whitespace-pre-line text-sm leading-[2] text-ink-soft sm:text-base">{reservation.thanksBody}</p>
                <a
                  href={contact.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center gap-2 rounded-full bg-line px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-line-deep"
                >
                  <LineIcon />
                  公式LINEも登録しておく
                </a>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-5 text-xs text-ink-soft underline underline-offset-4 hover:text-rose"
                >
                  フォームに戻る
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-7">
                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name" required>
                      お名前
                    </Label>
                    <input id="name" name="name" type="text" required autoComplete="name" placeholder="山田 花子" className={inputClass} />
                  </div>
                  <div>
                    <Label htmlFor="age" required>
                      年代
                    </Label>
                    <div className="relative">
                      <select id="age" name="age" required defaultValue="" className={`${inputClass} appearance-none pr-11`}>
                      <option value="" disabled>
                        選択してください
                      </option>
                      {reservation.ageOptions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                      <svg aria-hidden viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} className="pointer-events-none absolute top-1/2 right-4 h-[18px] w-[18px] -translate-y-1/2 text-gold">
                        <path d="m5 8 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" required>
                    メールアドレス
                  </Label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    placeholder="example@mail.com"
                    className={inputClass}
                  />
                </div>

                <fieldset>
                  <legend className="sr-only">希望面談方法</legend>
                  <Label required>希望面談方法</Label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {reservation.methodOptions.map((m, i) => (
                      <label key={m.value} className="group relative cursor-pointer">
                        <input type="radio" name="method" value={m.value} defaultChecked={i === 0} required className="peer sr-only" />
                        <span className="flex items-center gap-3 rounded-xl border border-gold/40 bg-white px-4 py-3.5 text-sm text-ink transition-all duration-300 peer-checked:border-rose peer-checked:bg-rose-pale/40 peer-focus-visible:ring-4 peer-focus-visible:ring-rose/20">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-gold/60 bg-white">
                            <span className="h-2.5 w-2.5 scale-0 rounded-full bg-rose transition-transform duration-300 group-has-[:checked]:scale-100" />
                          </span>
                          {m.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="date1" required>
                      第1希望日時
                    </Label>
                    <input id="date1" name="date1" type="datetime-local" required className={inputClass} />
                  </div>
                  <div>
                    <Label htmlFor="date2">第2希望日時</Label>
                    <input id="date2" name="date2" type="datetime-local" className={inputClass} />
                  </div>
                </div>

                <div>
                  <Label htmlFor="message">ご相談内容</Label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="例）アプリ婚活に疲れてしまい、相談所を検討しています。仕事が忙しいので、オンライン中心で進めたいです。"
                    className={`${inputClass} resize-y leading-relaxed`}
                  />
                </div>

                <p className="text-xs leading-relaxed text-ink-soft">{reservation.privacyNote}</p>

                {status === "error" && (
                  <p role="alert" className="rounded-xl bg-rose-pale px-4 py-3 text-sm text-rose-deep">
                    送信に失敗しました。お手数ですが時間をおいて再度お試しいただくか、公式LINEからご連絡ください。
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mx-auto flex w-full max-w-sm items-center justify-center gap-2 rounded-full bg-rose py-4 font-medium tracking-[0.1em] text-white shadow-[0_14px_30px_-12px_rgba(200,125,123,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose-deep disabled:translate-y-0 disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      送信中…
                    </>
                  ) : (
                    reservation.submitLabel
                  )}
                </button>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
