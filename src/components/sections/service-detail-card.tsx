import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

type Service = {
  slug: string;
  title: string;
  lead: string;
  included: string[];
  image: string;
  imageAlt: string;
};

export function ServiceDetailCard({ service, index }: { service: Service; index: number }) {
  const imageLeft = index % 2 === 1;
  return (
    <Reveal>
      <article
        id={service.slug}
        className={`grid scroll-mt-28 gap-6 rounded-[28px] bg-cream p-3 md:rounded-[32px] md:p-4 lg:items-center lg:gap-12 ${
          imageLeft ? "lg:grid-cols-[532px_1fr]" : "lg:grid-cols-[1fr_532px]"
        }`}
      >
        <div
          className={`relative aspect-[532/440] overflow-hidden rounded-[20px] md:rounded-3xl lg:aspect-auto lg:h-[440px] ${
            imageLeft ? "" : "lg:order-last"
          }`}
        >
          <Image src={service.image} alt={service.imageAlt} fill sizes="(min-width: 1024px) 532px, 100vw" className="object-cover" />
        </div>

        <div className={`flex flex-col items-start gap-6 px-3 pb-5 md:px-6 lg:py-8 ${imageLeft ? "lg:pr-8 lg:pl-6" : "lg:pr-6 lg:pl-8"}`}>
          <span className="rounded-full bg-white px-3 py-1.5 text-sm font-medium text-graphite">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-col gap-3">
            <h3 className="text-h3 text-ink">{service.title}</h3>
            <p className="text-lead text-muted">{service.lead}</p>
          </div>
          <hr className="w-full border-line" />
          <p className="text-eyebrow text-graphite">O que está incluído</p>
          <ul className="grid w-full gap-x-5 gap-y-3.5 sm:grid-cols-2">
            {service.included.map((item) => (
              <li key={item} className="flex items-start gap-2.5 leading-[1.6] text-ink">
                <CircleCheck className="mt-[3px] size-5 shrink-0 text-graphite" strokeWidth={1.75} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}
