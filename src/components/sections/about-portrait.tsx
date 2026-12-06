"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EASE_OUT, VIEWPORT } from "@/components/ui/reveal";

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

  return (
    <figure ref={ref} className="group relative mt-10 max-w-xs">
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-brass/50 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"
      />
      <motion.div
        initial={reduceMotion ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={VIEWPORT}
        transition={{ duration: 1.1, ease: EASE_OUT }}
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
            sizes="(min-width: 1024px) 320px, 80vw"
            className="object-cover grayscale-[30%] transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
          />
        </motion.div>
        <figcaption className="absolute inset-x-3 bottom-3 rounded-lg border border-white/10 bg-black/55 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm">
          {location ? `${location} · ` : ""}runs on black coffee
        </figcaption>
      </motion.div>
    </figure>
  );
}
