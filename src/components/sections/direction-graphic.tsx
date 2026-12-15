"use client";

import { motion, useReducedMotion } from "motion/react";
import { VertexMark } from "@/components/ui/icons";

export function DirectionGraphic() {
  const reduce = useReducedMotion();
  return (
    <div className="relative size-[280px] shrink-0" aria-hidden="true">
      <span className="absolute inset-[8.75px] rounded-full border-[29.17px] border-cream-strong" />
      <span className="absolute inset-[55.6px] rounded-full border-[18.75px] border-orange" />
      <motion.span
        className="absolute inset-[84.5px] flex items-center justify-center rounded-full bg-graphite text-orange"
        initial={reduce ? false : { rotate: 180 }}
        animate={{ rotate: 0 }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <VertexMark className="size-[58px]" />
      </motion.span>
      <span className="absolute top-[58px] left-[221px] size-[18px] rounded-full border-4 border-orange bg-graphite" />
    </div>
  );
}
