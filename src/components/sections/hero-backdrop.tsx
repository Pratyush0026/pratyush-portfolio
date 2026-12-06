"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const gridOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const pointerX = useSpring(useMotionValue(0), { stiffness: 300, damping: 40 });
  const pointerY = useSpring(useMotionValue(0), { stiffness: 300, damping: 40 });
  const spotlightOpacity = useSpring(0, { stiffness: 200, damping: 30 });
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${pointerX}px ${pointerY}px, black, transparent 75%)`;

  useEffect(() => {
    const section = ref.current?.parentElement;
    if (!section || reduceMotion) return;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      pointerX.set(event.clientX - rect.left);
      pointerY.set(event.clientY - rect.top);
      spotlightOpacity.set(1);
    };
    const onLeave = () => spotlightOpacity.set(0);

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [reduceMotion, pointerX, pointerY, spotlightOpacity]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0">
      <motion.div style={{ opacity: gridOpacity }} className="hero-grid absolute inset-0" />
      <motion.div
        style={{ opacity: spotlightOpacity, maskImage: spotlight, WebkitMaskImage: spotlight }}
        className="hero-grid-accent absolute inset-0"
      />
      <motion.div
        style={{ y: reduceMotion ? 0 : glowY }}
        className="absolute -top-40 right-[-10%] h-[520px] w-[520px]"
      >
        <div className="h-full w-full animate-drift rounded-full bg-brass/20 blur-[120px]" />
      </motion.div>
    </div>
  );
}
