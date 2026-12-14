type IconProps = { className?: string };

export function LineIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 3C6.48 3 2 6.64 2 11.12c0 4.02 3.56 7.38 8.37 8.02.33.07.77.22.88.5.1.25.07.65.03.9l-.14.86c-.04.25-.2.99.87.54 1.07-.45 5.76-3.39 7.86-5.8C21.33 14.55 22 12.92 22 11.12 22 6.64 17.52 3 12 3Zm-3.6 10.5H6.42a.52.52 0 0 1-.52-.52V9.04a.52.52 0 0 1 1.04 0v3.42H8.4a.52.52 0 0 1 0 1.04Zm2.05-.52a.52.52 0 0 1-1.04 0V9.04a.52.52 0 0 1 1.04 0v3.94Zm4.75 0a.52.52 0 0 1-.94.31l-2.02-2.75v2.44a.52.52 0 0 1-1.04 0V9.04a.52.52 0 0 1 .94-.31l2.02 2.75V9.04a.52.52 0 0 1 1.04 0v3.94Zm3.2-2.49a.52.52 0 0 1 0 1.04H16.9v.93h1.5a.52.52 0 0 1 0 1.04h-2.02a.52.52 0 0 1-.52-.52V9.04c0-.29.23-.52.52-.52h2.02a.52.52 0 0 1 0 1.04H16.9v.93h1.5Z" />
    </svg>
  );
}

export function CalendarIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden className={className}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" strokeLinecap="round" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function CheckIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden className={className}>
      <path d="m4.5 10.5 3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden className={className}>
      <path d="M4 10h12m-4.5-4.5L16 10l-4.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SparkleIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden className={className}>
      <path d="M10 3.5c.4 3.9 2.6 6.1 6.5 6.5-3.9.4-6.1 2.6-6.5 6.5-.4-3.9-2.6-6.1-6.5-6.5 3.9-.4 6.1-2.6 6.5-6.5Z" />
    </svg>
  );
}
