import { siteConfig } from "@/data/siteConfig";
import { FadeIn } from "../ui/FadeIn";
import { SectionHeading } from "../ui/SectionHeading";

export function Empathy() {
  const { empathy } = siteConfig;
  return (
    <section id="message" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-rose-pale/60 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-gold-pale/60 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading en={empathy.en} title={empathy.title} />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {empathy.worries.map((worry, i) => (
            <FadeIn as="li" key={worry} delay={i * 90}>
              <div className="relative h-full rounded-2xl border border-gold/25 bg-ivory px-6 py-6 shadow-[0_10px_30px_-20px_rgba(58,51,46,0.35)]">
                <span aria-hidden className="absolute -top-3 left-6 font-en text-4xl leading-none text-rose/50">
                  &ldquo;
                </span>
                <p className="text-[0.92rem] leading-relaxed text-ink">{worry}</p>
              </div>
            </FadeIn>
          ))}
        </ul>

        <FadeIn className="mt-16 flex flex-col items-center text-center sm:mt-20">
          <span aria-hidden className="h-14 w-px bg-gradient-to-b from-transparent to-gold" />
          <p className="mt-8 font-mincho text-xl leading-relaxed text-rose-deep sm:text-2xl">{empathy.messageTitle}</p>
          <p className="mt-7 max-w-2xl whitespace-pre-line text-left text-[0.92rem] leading-[2.2] text-ink-soft sm:text-center sm:text-base">
            {empathy.message}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
