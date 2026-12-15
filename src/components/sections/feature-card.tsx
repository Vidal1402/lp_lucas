import { NumberBadge, SparkleBubble } from "@/components/ui/section";

const tones = {
  white: { card: "border-line bg-white", title: "text-ink", body: "text-muted", badge: "light", bubble: "cream" },
  cream: { card: "border-line bg-cream", title: "text-ink", body: "text-muted", badge: "light", bubble: "white" },
  graphite: { card: "border-graphite bg-graphite", title: "text-white", body: "text-white/65", badge: "orange", bubble: "glass" },
} as const;

export function FeatureCard({
  n,
  title,
  body,
  tone = "white",
  className = "",
}: {
  n: number;
  title: string;
  body: string;
  tone?: keyof typeof tones;
  className?: string;
}) {
  const t = tones[tone];
  return (
    <article className={`flex flex-col gap-10 rounded-3xl border p-7 ${t.card} ${className}`}>
      <div className="flex items-center justify-between">
        <NumberBadge n={n} tone={t.badge} />
        <SparkleBubble tone={t.bubble} />
      </div>
      <div className="flex flex-col gap-2.5">
        <h3 className={`text-h4 ${t.title}`}>{title}</h3>
        <p className={`text-[15px] leading-[1.7] ${t.body}`}>{body}</p>
      </div>
    </article>
  );
}
