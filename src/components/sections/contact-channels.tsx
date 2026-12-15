import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { brand } from "@/content/site";

type Channel = { icon: LucideIcon; label: string; value: string; href?: string };

const channels: Channel[] = [
  { icon: Mail, label: "E-mail", value: brand.email, href: `mailto:${brand.email}` },
  { icon: Phone, label: "Telefone", value: brand.phone, href: brand.phoneHref },
  { icon: MapPin, label: "Escritório", value: brand.address },
];

const hours: Channel = { icon: Clock, label: "Horário de atendimento", value: brand.hours };

export function ContactChannels({ withHours = false }: { withHours?: boolean }) {
  const items = withHours ? [...channels, hours] : channels;
  return (
    <ul className="flex flex-col gap-3">
      {items.map(({ icon: Icon, label, value, href }) => (
        <li key={label} className="flex items-center gap-4 rounded-[20px] border border-line bg-white p-[18px]">
          <span className="flex size-[46px] shrink-0 items-center justify-center rounded-full bg-orange-soft text-graphite">
            <Icon className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm text-muted">{label}</p>
            {href ? (
              <a href={href} className="font-semibold [overflow-wrap:anywhere] text-ink hover:text-graphite">
                {value}
              </a>
            ) : (
              <p className="font-semibold [overflow-wrap:anywhere] text-ink">{value}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
