import type { ReactNode } from "react";
import { Sparkle } from "./icons";
import { Reveal } from "./reveal";

type Tone = "light" | "dark";

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`px-5 py-20 md:px-10 lg:py-28 ${className}`}>
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-12 lg:gap-14">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, tone = "light", centered = false }: { children: ReactNode; tone?: Tone; centered?: boolean }) {
  return (
    <p className={`text-eyebrow flex items-center gap-2 ${tone === "dark" ? "text-orange" : "text-graphite"} ${centered ? "justify-center" : ""}`}>
      <Sparkle className="size-3 text-orange" />
      {children}
    </p>
  );
}

export function TwoToneTitle({
  title,
  accent,
  tone = "light",
  as: Tag = "h2",
  className = "text-h2",
}: {
  title: string;
  accent: string;
  tone?: Tone | "orange";
  as?: "h1" | "h2";
  className?: string;
}) {
  const main = tone === "light" ? "text-ink" : "text-white";
  const second = tone === "light" ? "text-mist" : tone === "orange" ? "text-orange" : "text-white/50";
  return (
    <Tag className={className}>
      <span className={`block ${main}`}>{title}</span>
      <span className={`block ${second}`}>{accent}</span>
    </Tag>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  accent,
  intro,
  layout = "split",
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  accent: string;
  intro?: string;
  layout?: "split" | "center" | "left";
  tone?: Tone;
}) {
  if (layout === "center") {
    return (
      <Reveal className="flex flex-col items-center gap-6 text-center">
        <div className="flex flex-col gap-[18px]">
          <Eyebrow tone={tone} centered>
            {eyebrow}
          </Eyebrow>
          <TwoToneTitle title={title} accent={accent} tone={tone} />
        </div>
        {intro && <p className="text-lead max-w-[620px] text-muted">{intro}</p>}
      </Reveal>
    );
  }

  return (
    <Reveal
      className={`flex flex-col gap-6 ${layout === "split" ? "lg:flex-row lg:items-end lg:justify-between" : ""}`}
    >
      <div className="flex max-w-[660px] flex-col gap-[18px]">
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <TwoToneTitle title={title} accent={accent} tone={tone} />
      </div>
      {intro && (
        <p
          className={`text-lead ${layout === "left" ? "max-w-[620px]" : "max-w-[440px]"} ${
            tone === "dark" ? "text-white/70" : "text-muted"
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}

export function NumberBadge({ n, tone = "light" }: { n: number; tone?: "light" | "orange" }) {
  return (
    <span
      className={`inline-flex h-7 items-center rounded-full px-3 text-sm font-medium ${
        tone === "orange" ? "bg-orange text-graphite-deep" : "bg-orange-soft text-graphite"
      }`}
    >
      {String(n).padStart(2, "0")}
    </span>
  );
}

const bubbleTones = {
  cream: "bg-cream text-graphite",
  white: "bg-white text-graphite",
  glass: "bg-white/10 text-orange",
};

export function SparkleBubble({ tone = "cream" }: { tone?: keyof typeof bubbleTones }) {
  return (
    <span className={`flex size-10 items-center justify-center rounded-full ${bubbleTones[tone]}`}>
      <Sparkle className="size-3.5" />
    </span>
  );
}
