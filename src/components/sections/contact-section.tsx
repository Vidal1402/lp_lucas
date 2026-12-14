import { Mail, MapPin, Phone } from "lucide-react";
import { brand, home } from "@/content/site";
import { Eyebrow, Section, TwoToneTitle } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { LeadForm } from "./lead-form";

const channels = [
  { icon: Mail, label: "E-mail", value: brand.email, href: `mailto:${brand.email}` },
  { icon: Phone, label: "Telefone", value: brand.phone, href: brand.phoneHref },
  { icon: MapPin, label: "Escritório", value: brand.address },
];

export function ContactSection() {
  const c = home.contact;
  return (
    <Section id="contato" className="bg-cream">
      <div className="grid gap-12 lg:grid-cols-[440px_1fr] lg:gap-14">
        <Reveal className="flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-[18px]">
              <Eyebrow>{c.eyebrow}</Eyebrow>
              <TwoToneTitle title={c.title} accent={c.accent} />
            </div>
            <p className="text-lead text-muted">{c.intro}</p>
          </div>
          <ul className="flex flex-col gap-3">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4 rounded-[20px] border border-line bg-white p-[18px]">
                <span className="flex size-[46px] shrink-0 items-center justify-center rounded-full bg-lime-soft text-forest">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-muted">{label}</p>
                  {href ? (
                    <a href={href} className="font-semibold text-ink hover:text-forest">
                      {value}
                    </a>
                  ) : (
                    <p className="font-semibold text-ink">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <LeadForm />
        </Reveal>
      </div>
    </Section>
  );
}
