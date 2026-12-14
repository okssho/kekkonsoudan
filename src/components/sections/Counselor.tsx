import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import { FadeIn } from "../ui/FadeIn";
import { CheckIcon, InstagramIcon } from "../ui/Icons";
import { SectionHeading } from "../ui/SectionHeading";

export function Counselor() {
  const { counselor, contact } = siteConfig;
  return (
    <section id="counselor" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading en={counselor.en} title={counselor.title} />

        <div className="mt-16 grid items-start gap-10 sm:mt-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
          {/* 写真 */}
          <FadeIn className="relative mx-auto w-full max-w-md lg:sticky lg:top-28">
            <div className="relative">
              <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-full rounded-b-[2rem] border border-gold/50 sm:translate-x-4 sm:translate-y-4" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-cream">
                <Image src={counselor.image} alt={counselor.imageAlt} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
              </div>
            </div>
            <div className="relative mt-8 text-center">
              <p className="text-xs tracking-[0.2em] text-gold">{counselor.role}</p>
              <p className="mt-2 font-mincho text-2xl tracking-[0.2em] text-ink">{counselor.name}</p>
              <p className="mt-1 font-en text-base italic tracking-[0.12em] text-ink-soft">{counselor.nameEn}</p>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-rose/40 px-5 py-2.5 text-sm text-rose-deep transition-all duration-300 hover:border-transparent hover:bg-gradient-to-r hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
                Instagramを見る
              </a>
            </div>
          </FadeIn>

          {/* プロフィール本文 */}
          <div className="flex flex-col gap-6">
            <FadeIn className="relative rounded-[1.75rem] border border-gold/25 bg-cream p-7 sm:p-10">
              <span aria-hidden className="absolute -top-6 left-7 font-en text-7xl leading-none text-rose/40">
                &ldquo;
              </span>
              <p className="font-en text-sm italic tracking-[0.2em] text-gold">Greeting</p>
              <p className="mt-4 whitespace-pre-line text-[0.92rem] leading-[2.2] text-ink sm:text-base">{counselor.greeting}</p>
            </FadeIn>

            <div className="grid gap-6 sm:grid-cols-2">
              <FadeIn delay={100} className="rounded-[1.5rem] border border-gold/25 bg-ivory p-7">
                <p className="font-mincho text-base font-medium text-ink">保有資格</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {counselor.qualifications.map((q) => (
                    <li key={q} className="flex items-start gap-2 text-sm leading-relaxed text-ink-soft">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      {q}
                    </li>
                  ))}
                </ul>
              </FadeIn>
              <FadeIn delay={200} className="rounded-[1.5rem] border border-gold/25 bg-ivory p-7">
                <p className="font-mincho text-base font-medium text-ink">得意なサポート</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {counselor.specialties.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm leading-relaxed text-ink-soft">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-rose" />
                      {s}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            </div>

            <FadeIn delay={150} className="rounded-[1.5rem] bg-rose-pale/50 p-7 sm:p-9">
              <p className="font-en text-sm italic tracking-[0.2em] text-rose-deep">Personal Q&amp;A</p>
              <dl className="mt-5 divide-y divide-rose/20">
                {counselor.qa.map((item) => (
                  <div key={item.q} className="flex flex-col gap-1.5 py-4 first:pt-0 last:pb-0 sm:flex-row sm:gap-6">
                    <dt className="shrink-0 font-mincho text-sm font-medium text-rose-deep sm:w-40">Q. {item.q}</dt>
                    <dd className="text-sm leading-relaxed text-ink">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
