import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ScrollLine } from "@/components/ui/scroll-line";

const STEPS = [
  {
    title: "Understand the problem before the stack.",
    body: "I start with the people and the workflow: what's slow, what breaks, and what success looks like in numbers. That goes into a one-page brief, so everyone agrees on \"done\" before any code exists.",
  },
  {
    title: "Ship a thin slice in days, not weeks.",
    body: "Early on there's a working path from UI to API to database, deployed somewhere you can click. Real feedback beats a perfect spec, and integration surprises show up while they're still cheap to fix.",
  },
  {
    title: "Use AI where it earns its place.",
    body: "LLMs handle what plain code can't: reading messy text, classifying, drafting. Decisions, scores and payments stay in tested code. Model output is validated against a schema and traceable to its source, so it can be trusted and debugged.",
  },
  {
    title: "Build it production-ready from the start.",
    body: "Typed APIs, input validation, auth, encryption for sensitive data, rate limits, retries and fallbacks. Reusable components and a clean structure, so the tenth feature ships faster than the first.",
  },
  {
    title: "Measure, communicate, iterate.",
    body: "I track what matters: accuracy, latency, cost, page speed. You get short written updates, honest trade-offs and no surprises on demo day.",
  },
];

interface ApproachProps {
  title: string;
  subtitle?: string;
}

export function Approach({ title, subtitle }: ApproachProps) {
  return (
    <section id="approach" className="border-t border-line py-20 sm:py-28">
      <div className="container-content grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading eyebrow="03 — How I work" title={title} subtitle={subtitle} />
        </div>

        <div className="relative sm:pl-10">
          <ScrollLine className="inset-y-0 left-0 hidden sm:block" />
          <ol className="divide-y divide-line border-y border-line">
            {STEPS.map((item, i) => (
              <Reveal
                key={item.title}
                as="li"
                className="group relative grid gap-3 py-8 sm:grid-cols-[64px_1fr]"
              >
                <span
                  aria-hidden
                  className="absolute -left-10 top-10 hidden h-2 w-2 -translate-x-1/2 rounded-full border border-brass bg-bg transition-colors duration-300 group-hover:bg-brass sm:block"
                />
                <span className="font-mono text-sm text-brass">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl font-medium text-fg transition-transform duration-300 group-hover:translate-x-1">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-fg-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
