import Link from "next/link";
import { infoHub } from "@/content/info-hub";
import { Eyebrow, Section, TwoToneTitle } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function InfoHub() {
  const { eyebrow, title, accent, intro, topics } = infoHub;
  return (
    <Section className="bg-cream">
      <Reveal className="mx-auto flex max-w-[760px] flex-col gap-8">
        <div className="flex flex-col gap-6 text-center">
          <div className="flex flex-col items-center gap-[18px]">
            <Eyebrow centered>{eyebrow}</Eyebrow>
            <TwoToneTitle title={title} accent={accent} />
          </div>
          <p className="text-lead text-muted">{intro}</p>
        </div>

        <div className="flex flex-col gap-3">
          {topics.map((topic) => (
            <details
              key={topic.title}
              className="group rounded-[20px] border border-line bg-white open:border-cream-strong"
            >
              <summary className="cursor-pointer list-none px-6 py-[22px] font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-4">
                  <span>{topic.title}</span>
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-cream text-graphite transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </span>
              </summary>
              <div className="space-y-3 px-6 pb-[22px]">
                <p className="text-[15px] leading-[1.6] text-muted">{topic.body}</p>
              </div>
            </details>
          ))}
        </div>

        <p className="text-center text-sm text-muted">
          Quer ir mais a fundo? Veja{" "}
          <Link href="/servicos" className="font-medium text-graphite underline-offset-2 hover:underline">
            serviços
          </Link>
          ,{" "}
          <Link href="/precos" className="font-medium text-graphite underline-offset-2 hover:underline">
            preços
          </Link>
          ,{" "}
          <Link href="/processo" className="font-medium text-graphite underline-offset-2 hover:underline">
            processo
          </Link>{" "}
          ou{" "}
          <Link href="/contato" className="font-medium text-graphite underline-offset-2 hover:underline">
            fale com a gente
          </Link>
          .
        </p>
      </Reveal>
    </Section>
  );
}
