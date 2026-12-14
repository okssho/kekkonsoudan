import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import { FadeIn } from "../ui/FadeIn";
import { SparkleIcon } from "../ui/Icons";
import { SectionHeading } from "../ui/SectionHeading";

export function Reasons() {
  const { reasons } = siteConfig;
  return (
    <section id="reasons" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading en={reasons.en} title={reasons.title} />

        <div className="mt-16 flex flex-col gap-20 sm:mt-20 sm:gap-28">
          {reasons.items.map((item, i) => {
            const reverse = i % 2 === 1;
            return (
              <article
                key={item.no}
                className={`flex flex-col items-center gap-8 md:gap-14 ${reverse ? "md:flex-row-reverse" : "md:flex-row"}`}
              >
                <FadeIn className="relative w-full md:w-1/2">
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] rounded-tl-[6rem]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1.6s] ease-elegant group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/15 to-transparent" />
                  </div>
                  <span
                    aria-hidden
                    className={`absolute -bottom-8 font-en text-[6rem] leading-none text-gold/70 italic sm:text-[7.5rem] ${
                      reverse ? "right-4" : "left-4"
                    }`}
                  >
                    {item.no}
                  </span>
                </FadeIn>

                <FadeIn delay={150} className="w-full md:w-1/2">
                  <p className="font-en text-sm tracking-[0.25em] text-rose italic">Reason {item.no}</p>
                  <h3 className="mt-3 whitespace-pre-line font-mincho text-xl leading-relaxed font-medium text-ink sm:text-2xl">
                    {item.title}
                  </h3>
                  <span aria-hidden className="mt-6 block h-px w-12 bg-gold" />
                  <p className="mt-6 text-[0.92rem] leading-[2.1] text-ink-soft sm:text-base">{item.body}</p>
                  <ul className="mt-7 flex flex-wrap gap-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-1.5 rounded-full bg-rose-pale/70 px-4 py-1.5 text-xs tracking-[0.06em] text-rose-deep"
                      >
                        <SparkleIcon className="h-3 w-3" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
