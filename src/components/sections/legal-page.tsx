import { Fragment, type ReactNode } from "react";
import { brand } from "@/content/site";
import type { LegalDoc } from "@/content/legal";
import { Eyebrow, TwoToneTitle } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const contactLinks: Record<string, string> = {
  [brand.email]: `mailto:${brand.email}`,
  [brand.phone]: brand.phoneHref,
};

const contactPattern = new RegExp(
  `(${Object.keys(contactLinks)
    .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})`,
);

function withContactLinks(text: string): ReactNode[] {
  return text.split(contactPattern).map((part, i) =>
    contactLinks[part] ? (
      <a key={i} href={contactLinks[part]} className="underline-offset-2 transition-colors hover:text-ink hover:underline">
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <section className="px-5 pt-16 pb-20 md:px-10 lg:pt-24 lg:pb-28">
      <div className="mx-auto flex max-w-[760px] flex-col gap-10">
        <Reveal className="flex flex-col gap-6">
          <div className="flex flex-col gap-[18px]">
            <Eyebrow>Legal</Eyebrow>
            <TwoToneTitle as="h1" title={doc.title} accent={doc.accent} />
          </div>
          <p className="text-lead text-muted">Última atualização: {doc.updated}</p>
        </Reveal>
        <Reveal delay={0.05} className="flex flex-col">
          {doc.sections.map((s) => (
            <Fragment key={s.title}>
              <h2 className="mt-3.5 font-display text-[22px] leading-[1.3] font-medium tracking-[-0.01em] text-ink">{s.title}</h2>
              <p className="mt-3.5 leading-[1.7] text-muted">{withContactLinks(s.body)}</p>
            </Fragment>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
