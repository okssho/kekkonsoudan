import { siteConfig } from "@/data/siteConfig";
import { FadeIn } from "../ui/FadeIn";
import { CheckIcon } from "../ui/Icons";
import { SectionHeading } from "../ui/SectionHeading";

export function Pricing() {
  const { price } = siteConfig;
  return (
    <section id="price" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute top-1/3 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-rose-pale/50 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading en={price.en} title={price.title} lead={price.lead} />

        <div className="mt-16 grid gap-8 md:grid-cols-2 md:gap-6 lg:gap-10">
          {price.plans.map((plan, i) => (
            <FadeIn key={plan.id} delay={i * 150} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-[2rem] bg-ivory p-7 transition-all duration-500 ease-elegant hover:-translate-y-1.5 sm:p-10 ${
                  plan.recommended
                    ? "border-2 border-rose shadow-[0_30px_60px_-30px_rgba(200,125,123,0.55)]"
                    : "border border-gold/40 shadow-[0_24px_50px_-32px_rgba(58,51,46,0.35)]"
                }`}
              >
                {plan.recommended && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-rose px-5 py-1.5 text-xs font-medium tracking-[0.12em] whitespace-nowrap text-white shadow-md">
                    ★ おすすめ
                  </span>
                )}

                <p className={`font-en text-lg italic tracking-[0.2em] ${plan.recommended ? "text-rose" : "text-gold"}`}>
                  {plan.en}
                </p>
                <h3 className="mt-1 font-mincho text-xl font-medium text-ink sm:text-2xl">{plan.name}</h3>
                <p
                  className={`mt-3 inline-block self-start rounded-full px-3 py-1 text-[0.72rem] tracking-[0.06em] ${
                    plan.recommended ? "bg-rose-pale text-rose-deep" : "bg-gold-pale/70 text-ink"
                  }`}
                >
                  {plan.badge}
                </p>
                <p className="mt-4 text-[0.88rem] leading-[1.9] text-ink-soft">{plan.description}</p>

                <dl className="mt-7 divide-y divide-dashed divide-gold/40 border-y border-gold/40">
                  {plan.fees.map((fee) => {
                    const highlight = "highlight" in fee && fee.highlight;
                    return (
                      <div key={fee.label} className="flex items-baseline justify-between py-3.5">
                        <dt className="text-sm text-ink-soft">{fee.label}</dt>
                        <dd
                          className={`font-en tracking-wide ${
                            highlight ? "text-2xl font-semibold text-rose" : "text-xl font-medium text-ink"
                          }`}
                        >
                          {fee.value.replace(/円$/, "")}
                          {fee.value.endsWith("円") && <span className="ml-0.5 font-sans text-xs font-normal">円</span>}
                        </dd>
                      </div>
                    );
                  })}
                </dl>

                <ul className="mt-7 flex flex-1 flex-col gap-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${plan.recommended ? "bg-rose text-white" : "bg-gold text-white"}`}>
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#reservation"
                  className={`mt-9 block rounded-full py-4 text-center text-sm font-medium tracking-[0.1em] transition-all duration-300 ${
                    plan.recommended
                      ? "bg-rose text-white hover:bg-rose-deep"
                      : "border border-ink/70 text-ink hover:bg-ink hover:text-ivory"
                  }`}
                >
                  このプランについて相談する
                </a>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center">
          <p className="inline-block rounded-2xl border border-gold/40 bg-ivory/80 px-6 py-4 text-sm leading-relaxed text-ink">
            ※ {price.note}
          </p>
          <p className="mt-3 text-xs text-ink-soft">{price.taxNote}</p>
        </FadeIn>
      </div>
    </section>
  );
}
