"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import { CalendarIcon, LineIcon } from "./ui/Icons";

/** スマホ・タブレット時に画面下部へ常時固定する2ボタンバー */
export function MobileCtaBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-gold/25 bg-ivory/90 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-15px_rgba(58,51,46,0.25)] backdrop-blur-md transition-transform duration-500 ease-elegant lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2.5">
        <a
          href={siteConfig.contact.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-full bg-line py-3.5 text-[0.78rem] font-medium tracking-[0.04em] text-white active:scale-[0.98] sm:text-sm"
        >
          <LineIcon className="h-[18px] w-[18px]" />
          {siteConfig.mobileBar.line}
        </a>
        <a
          href="#reservation"
          className="flex items-center justify-center gap-1.5 rounded-full bg-rose py-3.5 text-[0.78rem] font-medium tracking-[0.04em] text-white active:scale-[0.98] sm:text-sm"
        >
          <CalendarIcon className="h-[18px] w-[18px]" />
          {siteConfig.mobileBar.reserve}
        </a>
      </div>
    </div>
  );
}
