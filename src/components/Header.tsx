"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import { LineIcon } from "./ui/Icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-elegant ${
        solid ? "border-b border-gold/20 bg-ivory/90 shadow-[0_4px_30px_-12px_rgba(58,51,46,0.15)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <a href="#top" className="group flex flex-col leading-none" onClick={() => setOpen(false)}>
          <span className="font-en text-[1.6rem] font-medium tracking-[0.06em] text-ink sm:text-[1.8rem]">
            {siteConfig.name}
          </span>
          <span className="mt-1 text-[0.6rem] tracking-[0.3em] text-gold">{siteConfig.nameKana}</span>
        </a>

        <nav aria-label="メインナビゲーション" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-2 text-[0.82rem] tracking-[0.12em] text-ink transition-colors hover:text-rose after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-rose after:transition-transform after:duration-500 hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#reservation"
            className="hidden rounded-full bg-rose px-6 py-3 text-[0.82rem] font-medium tracking-[0.1em] text-white shadow-[0_8px_20px_-8px_rgba(200,125,123,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose-deep sm:inline-block"
          >
            {siteConfig.reserveLabel}
          </a>
          <button
            type="button"
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ivory/70 lg:hidden"
          >
            <span
              className={`absolute h-px w-5 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[5px]"}`}
            />
            <span className={`absolute h-px w-5 bg-ink transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
            <span
              className={`absolute h-px w-5 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[5px]"}`}
            />
          </button>
        </div>
      </div>

    </header>
      {/* モバイルメニュー */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-16 z-40 bottom-0 overflow-y-auto bg-ivory transition-all duration-500 ease-elegant sm:top-[72px] lg:hidden ${
          open ? "visible opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="モバイルナビゲーション" className="px-6 pt-8 pb-32">
          <ul className="divide-y divide-gold/20 border-y border-gold/20">
            {siteConfig.nav.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-5 font-mincho text-lg text-ink"
                >
                  {item.label}
                  <span className="font-en text-sm italic text-gold">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-4">
            <a
              href="#reservation"
              onClick={() => setOpen(false)}
              className="rounded-full bg-rose py-4 text-center font-medium tracking-[0.1em] text-white"
            >
              {siteConfig.reserveLabel}
            </a>
            <a
              href={siteConfig.contact.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-line py-4 font-medium tracking-[0.1em] text-white"
            >
              <LineIcon />
              公式LINEで相談する
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
