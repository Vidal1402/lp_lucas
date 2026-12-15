import Link from "next/link";

const variants = {
  primary: { button: "bg-forest text-white hover:bg-forest-deep", dot: "bg-lime" },
  secondary: { button: "bg-white text-ink border border-line hover:border-sage", dot: "bg-forest" },
  accent: { button: "bg-lime text-ink hover:bg-[#c8e85a]", dot: "bg-forest" },
  dark: { button: "bg-forest-deep text-white hover:bg-[#0d3226]", dot: "bg-lime" },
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
