import { Sparkle } from "@/components/ui/icons";
import { PillButton } from "@/components/ui/pill-button";
import { TwoToneTitle } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function CtaBanner({
  title,
  accent,
  body,
  button,
}: {
  title: string;
  accent: string;
  body: string;
  button: { label: string; href: string };
}) {
  return (
    <section className="px-5 pb-20 md:px-10 lg:pb-28">
      <Reveal className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[28px] bg-graphite px-6 py-16 md:rounded-[36px] md:px-16 md:py-24">
        <Sparkle outline className="pointer-events-none absolute -top-[90px] -right-[40px] size-[320px] text-white/[0.12]" />
        <span className="pointer-events-none absolute -bottom-[140px] -left-[90px] size-[260px] rounded-full border-[24px] border-white/[0.1]" />
        <div className="relative flex flex-col items-center gap-7 text-center">
          <TwoToneTitle title={title} accent={accent} tone="orange" />
          <p className="text-lead max-w-[540px] text-white/65">{body}</p>
          <PillButton {...button} variant="accent" />
        </div>
      </Reveal>
    </section>
  );
}
