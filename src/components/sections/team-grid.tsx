import Image from "next/image";
import { team } from "@/content/site";
import { Reveal } from "@/components/ui/reveal";

export function TeamGrid({ showBio = false }: { showBio?: boolean }) {
  return (
    <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-4 ${showBio ? "auto-rows-fr" : ""}`}>
      {team.map((member, i) => (
        <Reveal key={member.name} delay={0.05 * i} className={showBio ? "h-full" : ""}>
          <article
            className={`flex flex-col gap-[18px] rounded-[26px] bg-white p-2.5 pb-[18px] ${
              showBio ? "h-full border border-line" : ""
            }`}
          >
            <div className="relative aspect-[268/340] overflow-hidden rounded-[18px]">
              <Image
                src={member.image}
                alt={`Retrato de ${member.name}, ${member.role}`}
                fill
                sizes="(min-width: 1024px) 268px, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-x-2.5 bottom-2.5 rounded-[14px] bg-white/85 px-3 py-2.5 backdrop-blur-md">
                <h3 className="font-display text-lg font-semibold text-ink">{member.name}</h3>
                <p className="text-[13px] text-graphite">{member.role}</p>
              </div>
            </div>
            {showBio && <p className="px-2 text-sm leading-[1.55] text-muted">{member.bio}</p>}
          </article>
        </Reveal>
      ))}
    </div>
  );
}
