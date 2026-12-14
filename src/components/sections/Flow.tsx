import { siteConfig } from "@/data/siteConfig";
import { FadeIn } from "../ui/FadeIn";
import { SectionHeading } from "../ui/SectionHeading";

export function Flow() {
  const { flow } = siteConfig;
  return (
    <section id="flow" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading en={flow.en} title={flow.title} lead={flow.lead} />

        <ol className="relative mt-16 sm:mt-20">
          {/* タイムラインの縦線 */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[27px] w-px bg-gradient-to-b from-gold/70 via-rose/50 to-gold/70 sm:left-[39px]" />

          {flow.steps.map((step, i) => (
            <FadeIn as="li" key={step.step} delay={i * 80} className="relative flex gap-5 pb-10 last:pb-0 sm:gap-8 sm:pb-12">
              <div className="relative z-10 flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border border-gold/50 bg-ivory shadow-[0_6px_18px_-10px_rgba(184,155,106,0.8)] sm:h-20 sm:w-20">
                <span className="font-en text-[0.6rem] tracking-[0.2em] text-gold sm:text-xs">STEP</span>
                <span className="font-en text-xl leading-none text-rose sm:text-3xl">{step.step}</span>
              </div>

              <div className="flex-1 rounded-2xl border border-gold/20 bg-ivory p-6 transition-all duration-500 ease-elegant hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(58,51,46,0.35)] sm:p-8">
                <span className="inline-block rounded-full bg-gold-pale/70 px-3 py-1 text-[0.7rem] tracking-[0.08em] text-ink sm:text-xs">
                  {step.tag}
                </span>
                <h3 className="mt-3 font-mincho text-lg leading-relaxed font-medium text-ink sm:text-xl">{step.title}</h3>
                <p className="mt-3 text-[0.88rem] leading-[2] text-ink-soft sm:text-[0.95rem]">{step.body}</p>
              </div>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
