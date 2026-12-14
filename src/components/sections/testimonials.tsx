import Image from "next/image";
import { home } from "@/content/site";
import { QuoteMark } from "@/components/ui/icons";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function Testimonials() {
  const t = home.testimonials;
  return (
    <Section>
      <SectionHeader eyebrow={t.eyebrow} title={t.title} accent={t.accent} intro={t.intro} />
      <div className="grid items-start gap-4 lg:grid-cols-3">
        {t.items.map((item, i) => {
          const featured = i === 0;
          return (
            <Reveal key={item.name} delay={0.05 * i}>
              <figure
                className={`flex flex-col gap-9 rounded-[28px] p-8 lg:p-10 ${
                  featured ? "bg-forest" : "border border-line bg-white"
                }`}
              >
                <QuoteMark className={`size-10 ${featured ? "text-lime" : "text-forest"}`} />
                <blockquote className={featured ? "text-h4 text-white" : "text-h3 text-ink"}>{item.quote}</blockquote>
                <figcaption
                  className={`flex items-center gap-3.5 border-t pt-6 ${featured ? "border-white/15" : "border-line"}`}
                >
                  <Image
                    src={item.image}
                    alt=""
                    width={48}
                    height={48}
                    className={`size-12 rounded-full object-cover ring-2 ${featured ? "ring-lime" : "ring-line"}`}
                  />
                  <div>
                    <p className={`font-display text-lg font-semibold ${featured ? "text-white" : "text-ink"}`}>{item.name}</p>
                    <p className={`text-[13px] ${featured ? "text-white/65" : "text-muted"}`}>{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
