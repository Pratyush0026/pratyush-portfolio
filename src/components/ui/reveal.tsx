"use client";

import { motion, type Variants } from "framer-motion";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT = { once: true, margin: "-80px" } as const;

const riseTransition = { duration: 0.7, ease: EASE_OUT };

// A delay set here would override the parent's stagger offset, so only add it when asked.
export const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay?: number) => ({
    opacity: 1,
    y: 0,
    transition: delay ? { ...riseTransition, delay } : riseTransition,
  }),
};

const pop: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 380, damping: 24 } },
};

export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
});

const TAGS = {
  div: motion.div,
  li: motion.li,
  ul: motion.ul,
  ol: motion.ol,
};

type Tag = keyof typeof TAGS;

interface RevealProps {
  children: React.ReactNode;
  as?: Tag;
  className?: string;
  delay?: number;
}

export function Reveal({ children, as = "div", className, delay }: RevealProps) {
  const Component = TAGS[as];
  return (
    <Component
      className={className}
      variants={rise}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {children}
    </Component>
  );
}

interface StaggerProps {
  children: React.ReactNode;
  as?: Tag;
  className?: string;
  gap?: number;
  delay?: number;
}

export function Stagger({ children, as = "div", className, gap, delay }: StaggerProps) {
  const Component = TAGS[as];
  return (
    <Component
      className={className}
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {children}
    </Component>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  as?: Tag;
  className?: string;
  effect?: "rise" | "pop";
}

export function StaggerItem({ children, as = "div", className, effect = "rise" }: StaggerItemProps) {
  const Component = TAGS[as];
  return (
    <Component className={className} variants={effect === "pop" ? pop : rise}>
      {children}
    </Component>
  );
}
