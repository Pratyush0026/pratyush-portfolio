"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { EASE_OUT, Stagger, StaggerItem } from "@/components/ui/reveal";

interface MetricsProps {
  metrics: { label: string; value: string }[];
}

export function Metrics({ metrics }: MetricsProps) {
  if (!metrics?.length) return null;

  return (
    <section className="border-b border-line">
      <Stagger gap={0.1} className="container-content grid grid-cols-2 gap-8 py-12 sm:grid-cols-4">
        {metrics.map((metric) => (
          <StaggerItem key={metric.label}>
            <p className="font-display text-4xl font-medium text-fg sm:text-5xl">
              <CountUp value={metric.value} />
            </p>
            <motion.span
              aria-hidden
              variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.3 }}
              className="mt-3 block h-px w-10 origin-left bg-brass"
            />
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
              {metric.label}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

// "12+" -> { target: 12, suffix: "+" }. Values without a leading number aren't animated.
function parseMetric(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  return match ? { target: Number(match[1]), suffix: match[2] } : null;
}

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    const parsed = parseMetric(value);
    if (!inView || !node || !parsed || reduceMotion) return;

    const controls = animate(0, parsed.target, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (latest) => {
        node.textContent = `${Math.round(latest)}${parsed.suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return <span ref={ref}>{value}</span>;
}
