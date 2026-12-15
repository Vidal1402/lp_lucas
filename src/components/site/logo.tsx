import Link from "next/link";
import { brand } from "@/content/site";
import { VertexMark } from "@/components/ui/icons";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" aria-label={`${brand.legalName}, página inicial`} className="flex items-center gap-2.5">
      <span
        className={`flex size-[34px] items-center justify-center rounded-[11px] ${
          tone === "dark" ? "bg-graphite text-orange" : "bg-orange text-graphite"
        }`}
      >
        <VertexMark className="size-[18px]" />
      </span>
      <span
        className={`font-display text-xl leading-none font-semibold tracking-[0.08em] ${
          tone === "dark" ? "text-ink" : "text-white"
        }`}
      >
        {brand.name}
      </span>
    </Link>
  );
}
