import { siteConfig } from "@/data/siteConfig";
import { InstagramIcon, LineIcon } from "./ui/Icons";

export function Footer() {
  const { contact } = siteConfig;
  return (
    <footer className="bg-ink pt-16 pb-28 text-ivory/80 lg:pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-en text-3xl tracking-[0.06em] text-ivory">{siteConfig.name}</p>
            <p className="mt-1 text-[0.65rem] tracking-[0.3em] text-gold">{siteConfig.nameKana}</p>
            <p className="mt-5 text-xs leading-loose">
              {siteConfig.tagline}
              <br />
              対面エリア：{contact.area}周辺 ／ オンライン：全国対応
              <br />
              受付時間：{contact.businessHours}
            </p>
          </div>

          <nav aria-label="フッターナビゲーション">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-rose">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#reservation" className="transition-colors hover:text-rose">
                  無料カウンセリング
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex gap-3">
            <a
              href={contact.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="公式LINE"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 transition-colors hover:border-line hover:bg-line hover:text-white"
            >
              <LineIcon />
            </a>
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 transition-colors hover:border-rose hover:bg-rose hover:text-white"
            >
              <InstagramIcon />
            </a>
            <a
              href={contact.noteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="note"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 font-en text-sm transition-colors hover:border-ivory hover:bg-ivory hover:text-ink"
            >
              note
            </a>
          </div>
        </div>

        <p className="mt-14 border-t border-ivory/15 pt-6 text-center font-en text-xs tracking-[0.15em] text-ivory/50">
          {siteConfig.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
