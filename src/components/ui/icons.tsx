type IconProps = { className?: string };

export function Sparkle({ className, outline = false }: IconProps & { outline?: boolean }) {
  return (
    <svg
      viewBox="-1 -1 26 26"
      aria-hidden="true"
      className={className}
      fill={outline ? "none" : "currentColor"}
      stroke={outline ? "currentColor" : "none"}
      strokeWidth={outline ? 1.8 : 0}
    >
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

export function VertexMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 16.5 12 7l7 9.5" />
      <circle cx="12" cy="7" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function QuoteMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <circle cx="12" cy="16" r="5" />
      <path d="M17 16c0 6-3 10.5-8 12" />
      <circle cx="27" cy="16" r="5" />
      <path d="M32 16c0 6-3 10.5-8 12" />
    </svg>
  );
}
