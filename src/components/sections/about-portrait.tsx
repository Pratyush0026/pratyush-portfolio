"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { EASE_OUT, VIEWPORT } from "@/components/ui/reveal";

const frame: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, delay: 0.7 } },
};

const curtain: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  visible: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.1, ease: EASE_OUT } },
};

interface AboutPortraitProps {
  src: string;
  name: string;
  location?: string;
}

export function AboutPortrait({ src, name, location }: AboutPortraitProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  // The figure drives the reveal: some mobile browsers never report a fully clipped element as in view.
  return (
    <motion.figure
      ref={ref}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={VIEWPORT}
      className="group relative mt-10 max-w-xs"
    >
      <motion.div
        aria-hidden
        variants={frame}
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-brass/50 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"
      />
      <motion.div
        variants={curtain}
        className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-bg-alt"
      >
        <motion.div
          style={{ y: reduceMotion ? 0 : imageY }}
          className="absolute inset-x-0 -inset-y-[8%]"
        >
          <Image
            src={src}
            alt={`Portrait of ${name}`}
            fill
            unoptimized
            className="object-cover"
          />
        </motion.div>
        <figcaption className="absolute inset-x-3 bottom-3 rounded-lg border border-white/10 bg-black/55 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm">
          {location ? `${location} · ` : ""}runs on black coffee
        </figcaption>
      </motion.div>
    </motion.figure>
  );
}
