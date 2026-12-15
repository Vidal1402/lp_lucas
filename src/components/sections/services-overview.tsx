import Image from "next/image";
import Link from "next/link";
import { home, services } from "@/content/site";
import { PillButton } from "@/components/ui/pill-button";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function ServicesOverview() {
  const s = home.services;
  return (
    <Section className="bg-cream">
      <SectionHeader eyebrow={s.eyebrow} title={s.title} accent={s.accent} intro={s.intro} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => {
          const featured = i === 0;
          return (
            <Reveal key={service.slug} delay={0.05 * i} className="h-full">
              <Link
                href={`/servicos#${service.slug}`}
                className={`group flex h-full flex-col gap-6 rounded-3xl p-3 transition-transform duration-300 hover:-translate-y-1 ${
                  featured ? "bg-graphite" : "border border-line bg-white"
                }`}
              >
                <div className="flex min-h-[190px] flex-1 flex-col gap-2.5 px-3.5 pt-4">
                  <span className={`text-sm font-medium ${featured ? "text-orange" : "text-mist"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={`text-h4 ${featured ? "text-white" : "text-ink"}`}>{service.title}</h3>
                  <p className={`text-sm leading-[1.55] ${featured ? "text-white/70" : "text-muted"}`}>{service.summary}</p>
                </div>
                <div className="relative h-[200px] overflow-hidden rounded-2xl">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 264px, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
      <div className="flex justify-center">
        <PillButton {...s.cta} variant="secondary" />
      </div>
    </Section>
  );
}
