import Link from "next/link";

const variants = {
  primary: { button: "bg-graphite text-white hover:bg-graphite-deep", dot: "bg-orange" },
  secondary: { button: "bg-white text-ink border border-line hover:border-mist", dot: "bg-graphite" },
  accent: { button: "bg-orange text-ink hover:bg-[#d06c28]", dot: "bg-graphite" },
  dark: { button: "bg-slate text-white hover:bg-[#4d565b]", dot: "bg-orange" },
};

export type PillVariant = keyof typeof variants;

export function PillButton({
  href,
  label,
  variant = "primary",
  className = "",
}: {
  href: string;
  label: string;
  variant?: PillVariant;
  className?: string;
}) {
  const v = variants[variant];
  return (
    <Link
      href={href}
      className={`text-button inline-flex min-h-[47px] max-w-full items-center gap-2.5 rounded-full px-6 py-2.5 text-left sm:whitespace-nowrap transition-colors duration-200 ${v.button} ${className}`}
    >
      <span className={`size-2 shrink-0 rounded-full ${v.dot}`} aria-hidden="true" />
      {label}
    </Link>
  );
}
