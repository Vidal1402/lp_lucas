import { NumberBadge, SparkleBubble } from "@/components/ui/section";

export function FeatureCard({ n, title, body, className = "" }: { n: number; title: string; body: string; className?: string }) {
  return (
    <article className={`flex flex-col gap-10 rounded-3xl border border-line bg-white p-7 ${className}`}>
      <div className="flex items-center justify-between">
        <NumberBadge n={n} />
        <SparkleBubble />
      </div>
      <div className="flex flex-col gap-2.5">
        <h3 className="text-h4 text-ink">{title}</h3>
        <p className="text-[15px] leading-[1.7] text-muted">{body}</p>
      </div>
    </article>
  );
}
