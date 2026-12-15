import type { Metadata } from "next";
import { notFoundPage } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";
import { PillButton } from "@/components/ui/pill-button";
import { Reveal } from "@/components/ui/reveal";
import { DirectionGraphic } from "@/components/sections/direction-graphic";

export const metadata: Metadata = buildPageMetadata({
  ...notFoundPage.meta,
  path: "/nao-encontrada",
  noIndex: true,
});

export default function NotFound() {
  const { badge, title, accent, intro, primary, secondary } = notFoundPage;
  return (
    <section className="px-5 pt-16 pb-24 md:px-10 lg:pt-24 lg:pb-32">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-8 text-center">
        <DirectionGraphic />
        <Reveal className="flex flex-col items-center gap-8">
          <span className="text-eyebrow rounded-full bg-cream px-3.5 py-2 text-graphite">{badge}</span>
          <h1 className="text-h1 max-w-[760px]">
            <span className="block text-ink">{title}</span>
            <span className="block text-mist">{accent}</span>
          </h1>
          <p className="text-lead max-w-[520px] text-muted">{intro}</p>
          <div className="flex flex-col items-center gap-3">
            <PillButton href={primary.href} label={primary.label} />
            <PillButton href={secondary.href} label={secondary.label} variant="secondary" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
