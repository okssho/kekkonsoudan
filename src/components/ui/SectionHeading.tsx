import { FadeIn } from "./FadeIn";

type Props = {
  en: string;
  title: string;
  lead?: string;
  align?: "center" | "left";
};

export function SectionHeading({ en, title, lead, align = "center" }: Props) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <FadeIn className={`flex flex-col ${alignClass} gap-4`}>
      <span className="flex items-center gap-3 font-en text-lg italic tracking-[0.2em] text-gold sm:text-xl">
        <span aria-hidden className="h-px w-8 bg-gold/60" />
        {en}
        <span aria-hidden className="h-px w-8 bg-gold/60" />
      </span>
      <h2 className="whitespace-pre-line font-mincho text-2xl leading-relaxed font-medium text-ink sm:text-3xl lg:text-[2.25rem]">
        {title}
      </h2>
      {lead && (
        <p className="mt-2 whitespace-pre-line text-sm leading-loose text-ink-soft sm:text-base">{lead}</p>
      )}
    </FadeIn>
  );
}
