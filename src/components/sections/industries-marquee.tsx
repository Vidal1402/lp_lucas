import { home, industries } from "@/content/site";
import { Sparkle } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

export function IndustriesMarquee() {
  const loop = [...industries, ...industries];
  return (
    <section className="px-5 pt-[88px] pb-10 md:px-10">
      <Reveal className="mx-auto flex max-w-[1200px] flex-col gap-8">
        <div className="flex flex-col items-center gap-2.5 text-center">
          <h2 className="text-h4 text-ink">{home.trusted.title}</h2>
          <p className="max-w-[560px] leading-[1.6] text-muted">{home.trusted.body}</p>
        </div>
        <div className="relative overflow-hidden border-y border-line py-[22px]">
          <ul className="animate-marquee flex w-max items-center gap-10">
            {loop.map((name, i) => (
              <li key={i} aria-hidden={i >= industries.length} className="flex items-center gap-10">
                <span className="text-h4 whitespace-nowrap text-mist">{name}</span>
                <Sparkle className="size-3.5 text-graphite" />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
