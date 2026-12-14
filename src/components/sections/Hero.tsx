import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import { CalendarIcon, CheckIcon, LineIcon } from "../ui/Icons";

export function Hero() {
  const { hero, contact } = siteConfig;
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden pb-28 sm:items-center sm:pb-0">
      {/* 背景ビジュアル */}
      <div className="absolute inset-0">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="slow-zoom object-cover object-[60%_center]"
        />
        {/* 柔らかなグラデーションオーバーレイ */}
        <div className="absolute inset-0 bg-gradient-to-t from-ivory via-ivory/80 to-ivory/10 sm:bg-gradient-to-r sm:from-ivory sm:via-ivory/85 sm:to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(243,227,224,0.55),transparent_60%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 sm:px-8 sm:pt-32 lg:pt-24">
        <div className="max-w-2xl">
          <p className="hero-rise font-en text-base italic tracking-[0.18em] text-gold sm:text-lg" style={{ animationDelay: "0.2s" }}>
            {hero.eyebrow}
          </p>

          <h1
            className="hero-rise mt-5 font-mincho text-[1.42rem] leading-[1.8] tracking-[0.02em] min-[400px]:text-[1.6rem] sm:tracking-[0.04em] font-medium text-ink sm:text-[2.4rem] lg:text-[2.9rem]"
            style={{ animationDelay: "0.45s" }}
          >
            {hero.mainCopy.map((line, i) => (
              <span key={line} className="block">
                {i === hero.mainCopy.length - 1 ? (
                  <span className="bg-[linear-gradient(transparent_65%,rgba(200,125,123,0.22)_65%)]">{line}</span>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>

          <p
            className="hero-rise mt-6 max-w-xl text-sm leading-[2.1] text-ink-soft sm:text-base"
            style={{ animationDelay: "0.7s" }}
          >
            {hero.subCopy}
          </p>

          <ul className="hero-rise mt-7 flex flex-wrap gap-2.5" style={{ animationDelay: "0.9s" }}>
            {hero.badges.map((badge) => (
              <li
                key={badge}
                className="flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/70 px-3 py-1.5 text-[0.72rem] sm:px-3.5 sm:py-2 tracking-[0.06em] text-ink backdrop-blur-sm sm:text-[0.8rem]"
              >
                <CheckIcon className="h-3.5 w-3.5 text-rose" />
                {badge}
              </li>
            ))}
          </ul>

          <div className="hero-rise mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4" style={{ animationDelay: "1.1s" }}>
            <a
              href="#reservation"
              className="group flex items-center justify-center gap-2.5 rounded-full bg-rose px-6 py-4 text-[0.95rem] font-medium tracking-[0.06em] sm:px-8 sm:text-base text-white shadow-[0_14px_30px_-12px_rgba(200,125,123,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose-deep"
            >
              <CalendarIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              {hero.primaryCta}
            </a>
            <a
              href={contact.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2.5 rounded-full border border-line bg-white/80 px-6 py-4 text-[0.95rem] font-medium tracking-[0.06em] sm:px-8 sm:text-base text-line-deep backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-line hover:text-white"
            >
              <LineIcon className="h-5 w-5" />
              {hero.lineCta}
            </a>
          </div>
        </div>
      </div>

      {/* スクロール誘導 */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="font-en text-xs tracking-[0.3em] text-ink-soft">SCROLL</span>
        <span className="relative h-12 w-px overflow-hidden bg-gold/30">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-line_2.4s_ease-in-out_infinite] bg-gold" />
        </span>
      </div>
    </section>
  );
}
