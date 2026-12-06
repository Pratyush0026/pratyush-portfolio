"use client";

import { useEffect, useState } from "react";

const LINE_WIDTH = 42;
const CHAR_MS = 35;
const LINE_PAUSE_MS = 350;
const LOOP_PAUSE_MS = 3500;

const ENTRIES = [
  { time: "07:00", cmd: "brew --black --no-sugar", out: "ok" },
  { time: "09:30", cmd: 'standup: "no blockers"', out: "(lie)" },
  { time: "10:15", cmd: 'prompt.v14("be concise")', out: "it wasn't" },
  { time: "11:40", cmd: "llm.output.isValidJSON()", out: "almost" },
  { time: "13:10", cmd: 'lunch.skip("one more bug")', out: "-1 meal" },
  { time: "15:20", cmd: "rag.retrieve(docs)", out: "docs from 2019" },
  { time: "17:55", cmd: 'pm.say("small change")', out: "3-day ticket" },
  { time: "23:40", cmd: 'git commit -m "final_v2"', out: "shipped" },
];

interface Segment {
  text: string;
  className: string;
}

const LINES: Segment[][] = [
  ...ENTRIES.map(({ time, cmd, out }) => [
    { text: time, className: "text-brass" },
    { text: `  ${cmd}`.padEnd(LINE_WIDTH - time.length - out.length), className: "text-fg-muted" },
    { text: out, className: "text-emerald-500" },
  ]),
  [{ text: "$ coffee #4 brewing. shipping anyway.", className: "font-medium text-fg" }],
];

const lineLength = (line: Segment[]) => line.reduce((sum, s) => sum + s.text.length, 0);

interface Cursor {
  line: number;
  char: number;
}

export function DayLog() {
  // null means "show everything": the server render, and visitors who prefer reduced motion.
  const [cursor, setCursor] = useState<Cursor | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCursor({ line: 0, char: 0 });
  }, []);

  useEffect(() => {
    if (!cursor) return;

    const isLineDone = cursor.char >= lineLength(LINES[cursor.line]);
    const isLastLine = cursor.line === LINES.length - 1;

    let next: Cursor = { line: cursor.line, char: cursor.char + 1 };
    let wait = CHAR_MS;
    if (isLineDone && !isLastLine) {
      next = { line: cursor.line + 1, char: 0 };
      wait = LINE_PAUSE_MS;
    } else if (isLineDone) {
      next = { line: 0, char: 0 };
      wait = LOOP_PAUSE_MS;
    }

    const timer = setTimeout(() => setCursor(next), wait);
    return () => clearTimeout(timer);
  }, [cursor]);

  const visibleChars = (index: number) => {
    if (!cursor || index < cursor.line) return Infinity;
    return index === cursor.line ? cursor.char : 0;
  };

  const activeLine = cursor?.line ?? LINES.length - 1;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-bg-alt/80 p-5 font-mono text-[11px] shadow-sm backdrop-blur-sm sm:text-xs">
      <div className="mb-4 flex items-center gap-1.5 border-b border-line pb-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-2 truncate text-fg-muted">pratyush@prod: ~/today.log</span>
      </div>

      <ul className="space-y-2.5">
        {LINES.map((line, index) => (
          <li
            key={index}
            className={index === LINES.length - 1 ? "whitespace-pre pt-2" : "whitespace-pre"}
          >
            <TypedLine
              segments={line}
              visible={visibleChars(index)}
              showCaret={index === activeLine}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function TypedLine({
  segments,
  visible,
  showCaret,
}: {
  segments: Segment[];
  visible: number;
  showCaret: boolean;
}) {
  let offset = 0;

  return (
    <>
      {segments.map((segment, i) => {
        const start = offset;
        const end = offset + segment.text.length;
        offset = end;

        const shown = segment.text.slice(0, Math.max(0, visible - start));
        const hidden = segment.text.slice(shown.length);
        const isLast = i === segments.length - 1;
        const caretHere = showCaret && visible >= start && (visible < end || isLast);

        return (
          <span key={i} className={segment.className}>
            {shown}
            {caretHere && <Caret />}
            <span className="invisible">{hidden}</span>
          </span>
        );
      })}
    </>
  );
}

function Caret() {
  return (
    <span aria-hidden className="relative">
      <span className="absolute left-0 animate-blink text-fg">▍</span>
    </span>
  );
}
