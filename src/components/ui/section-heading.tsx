"use client";

import { motion, type Variants } from "framer-motion";
import { EASE_OUT, VIEWPORT, rise, stagger } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

const word: Variants = {
  hidden: { y: "110%" },
  visible: { y: 0, transition: { duration: 0.8, ease: EASE_OUT } },
};

const line: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.6, ease: EASE_OUT } },
};

export function SectionHeading({ eyebrow, title, subtitle, align = "left" }: SectionHeadingProps) {
  const words = title.split(" ");

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={stagger(0.1)}
      className={cn(align === "center" && "mx-auto max-w-2xl text-center")}
    >
      <motion.p
        variants={rise}
        className={cn("eyebrow mb-3 flex items-center gap-3", align === "center" && "justify-center")}
      >
        <motion.span aria-hidden variants={line} className="h-px w-8 origin-left bg-brass" />
        {eyebrow}
      </motion.p>

      <motion.h2
        variants={stagger(0.06)}
        className="font-display text-3xl font-medium tracking-tight text-fg sm:text-4xl"
      >
        <span className="sr-only">{title}</span>
        <span aria-hidden>
          {words.map((w, i) => (
            <span key={`${w}-${i}`}>
              <span className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span variants={word} className="inline-block">
                  {w}
                </motion.span>
              </span>{" "}
            </span>
          ))}
        </span>
      </motion.h2>

      {subtitle && (
        <motion.p variants={rise} className="mt-3 text-base text-fg-muted sm:text-lg">
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
