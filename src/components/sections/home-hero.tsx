import Image from "next/image";
import { home, team } from "@/content/site";
import { PillButton } from "@/components/ui/pill-button";
import { Eyebrow, TwoToneTitle } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const bars = [18, 26, 22, 34, 44];

export function HomeHero() {
  const { hero } = home;
  return (
    <section className="px-2 pt-2 md:px-4 md:pt-4">
      <div className="mx-auto grid max-w-[1440px] gap-9 rounded-[28px] bg-cream px-[18px] pt-8 pb-[18px] md:rounded-[40px] md:p-14 lg:grid-cols-2 lg:items-center lg:gap-14 lg:pl-[72px]">
        <Reveal className="flex flex-col items-start gap-[30px]">
          <span className="max-w-full rounded-[18px] bg-white px-3.5 py-2 sm:rounded-full sm:whitespace-nowrap">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </span>
          <TwoToneTitle as="h1" className="text-h1" title={hero.title} accent={hero.accent} />
          <p className="text-lead max-w-[540px] text-muted">{hero.body}</p>
          <div className="flex flex-wrap gap-3">
            <PillButton {...hero.primary} />
            <PillButton {...hero.secondary} variant="secondary" />
          </div>
          <div className="flex flex-col items-start gap-3.5 sm:flex-row sm:items-center">
            <div className="flex">
              {team.slice(0, 3).map((member) => (
                <Image
                  key={member.name}
                  src={member.image}
                  alt=""
                  width={38}
                  height={38}
                  className="size-[38px] rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <p className="text-sm leading-[1.3] font-medium text-ink sm:max-w-[260px]">{hero.trust}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative aspect-[338/417] overflow-hidden rounded-[24px] sm:aspect-[604/580] md:rounded-[30px] lg:aspect-auto lg:h-[580px]">
          <Image
            src="/images/hero-multa.jpg"
            alt="Agente de trânsito entregando multa a motorista preocupado dentro do carro em via urbana"
            fill
            priority
            sizes="(min-width: 1024px) 604px, 100vw"
            className="object-cover"
          />
          <div className="absolute top-3.5 left-3.5 flex w-[170px] flex-col gap-3 rounded-[20px] bg-graphite p-3.5 shadow-float sm:top-6 sm:left-6 sm:w-[200px] sm:gap-3.5 sm:p-[18px]">
            <p className="text-sm text-white/65">{hero.focusCard.label}</p>
            <p className="text-h4 text-white">{hero.focusCard.value}</p>
            <div className="flex h-11 items-end gap-1.5">
              {bars.map((h, i) => (
                <span
                  key={h}
                  style={{ height: h }}
                  className={`w-7 rounded-[5px] ${i === bars.length - 1 ? "bg-orange" : "bg-white/20"}`}
                />
              ))}
            </div>
          </div>
          <div className="absolute right-3.5 bottom-4 flex w-[210px] flex-col gap-2.5 rounded-[20px] bg-white p-3.5 shadow-float sm:right-6 sm:bottom-[30px] sm:w-[240px] sm:gap-3 sm:p-[18px]">
            <p className="text-sm text-muted">{hero.progressCard.label}</p>
            <p className="text-h3">{hero.progressCard.value}</p>
            <div className="h-1.5 rounded-full bg-cream-strong">
              <div className="h-full w-[76%] rounded-full bg-graphite" />
            </div>
            <p className="text-sm leading-[1.55] text-graphite">{hero.progressCard.caption}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
