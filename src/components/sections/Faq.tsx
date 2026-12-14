"use client";

import { useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import { FadeIn } from "../ui/FadeIn";
import { SectionHeading } from "../ui/SectionHeading";

export function Faq() {
  const { faq } = siteConfig;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading en={faq.en} title={faq.title} />

        <div className="mt-14 flex flex-col gap-4">
          {faq.items.map((item, i) => {
            const open = openIndex === i;
            const id = `faq-${i}`;
            return (
              <FadeIn key={item.q} delay={i * 60}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-ivory transition-colors duration-500 ${
                    open ? "border-rose/50 shadow-[0_18px_40px_-28px_rgba(200,125,123,0.6)]" : "border-gold/30"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`${id}-panel`}
                      id={`${id}-button`}
                      onClick={() => setOpenIndex(open ? null : i)}
                      className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-7 sm:py-6"
                    >
                      <span className="font-en text-2xl leading-none text-rose italic">Q</span>
                      <span className="flex-1 font-mincho text-[0.95rem] leading-relaxed font-medium text-ink sm:text-base">
                        {item.q}
                      </span>
                      <span
                        aria-hidden
                        className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-elegant ${
                          open ? "rotate-180 border-rose bg-rose text-white" : "border-gold/50 text-gold"
                        }`}
                      >
                        <span className="absolute h-px w-3 bg-current" />
                        <span className={`absolute h-3 w-px bg-current transition-transform duration-500 ${open ? "scale-y-0" : ""}`} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`${id}-panel`}
                    role="region"
                    aria-labelledby={`${id}-button`}
                    className={`grid transition-[grid-template-rows] duration-500 ease-elegant ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex gap-4 border-t border-dashed border-gold/30 mx-5 px-0 py-5 sm:mx-7 sm:py-6">
                        <span className="font-en text-2xl leading-none text-gold italic">A</span>
                        <p className="flex-1 text-[0.88rem] leading-[2] text-ink-soft sm:text-[0.95rem]">{item.a}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
