import Link from "next/link";
import { brand, navLinks, socialLinks } from "@/content/site";
import { PillButton } from "@/components/ui/pill-button";
import { Logo } from "./logo";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3.5">
      <p className="text-eyebrow text-lime">{title}</p>
      <ul className="flex flex-col gap-3.5 text-sm leading-[1.55] text-white/65">{children}</ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-navy px-5 pt-[88px] pb-8 md:px-10">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-14">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="flex max-w-[400px] flex-col items-start gap-[22px]">
            <Logo tone="light" />
            <p className="text-h3 text-white">{brand.tagline}</p>
            <p className="leading-[1.6] text-white/65">{brand.description}</p>
            <PillButton href="/contato" label="Agendar consultoria" variant="accent" className="mt-1" />
          </div>

          <div className="grid gap-9 rounded-[28px] border border-white/10 bg-white/5 p-9 sm:grid-cols-3 lg:w-[752px]">
            <Column title="Links rápidos">
              {[{ label: "Início", href: "/" }, ...navLinks].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </Column>
            <Column title="Contato">
              <li>
                <a href={`mailto:${brand.email}`} className="hover:text-white">
                  {brand.email}
                </a>
              </li>
              <li>
                <a href={brand.phoneHref} className="hover:text-white">
                  {brand.phone}
                </a>
              </li>
              <li>{brand.address}</li>
              <li>{brand.hours}</li>
            </Column>
            <Column title="Redes">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </Column>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="font-display text-center text-[clamp(72px,17vw,220px)] leading-[0.9] font-semibold tracking-[-0.04em] text-navy-word select-none"
        >
          {brand.name}
        </p>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {brand.legalName}. Todos os direitos reservados.</p>
          <div className="flex gap-6 text-white/80">
            <Link href="/privacidade" className="hover:text-white">
              Política de privacidade
            </Link>
            <Link href="/termos" className="hover:text-white">
              Termos de uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
