"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useSelectedLayoutSegment } from "next/navigation";
import type { ReactNode } from "react";
import { profile } from "@/lib/portfolio";
import { display } from "./styles";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className,
  delay = 1.37,
  duration = 0.75,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  const home = useSelectedLayoutSegment() === null;
  const reduce = useReducedMotion();
  return (
    <motion.div
      key={home ? "intro" : "static"}
      className={className}
      initial={home && !reduce ? { opacity: 0, y: 20 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={reduce ? { duration: 0 } : { ease, delay, duration }}
    >
      {children}
    </motion.div>
  );
}

const strokes = [
  { width: 7.4, delay: 0, duration: 0.18, d: "M36 15Q24 36 16 59" },
  {
    width: 6.5,
    delay: 0.11,
    duration: 0.29,
    d: "M9 29C23 2 78 -5 59 29C48 48 13 69 6 54Q3 48 20 42",
  },
  {
    width: 6,
    delay: 0.32,
    duration: 0.48,
    d: "M76 39C73 29 55 43 54 54C53 65 70 47 78 36C67 60 76 62 96 36L86 56C92 49 110 27 107 40C97 66 111 55 124 37C109 63 132 54 142 42C151 29 133 34 130 48C128 69 163 40 173 20C183 -2 159 20 153 47Q148 67 178 46",
  },
  { width: 7, delay: 0.76, duration: 0.07, d: "M128 26l2 -3" },
  { width: 3.5, delay: 0.8, duration: 0.18, d: "M43 70Q114 57 165 63" },
];

export function Signature({ compact = false }: { compact?: boolean } = {}) {
  const home = useSelectedLayoutSegment() === null;
  const reduce = useReducedMotion();
  const intro = home && !reduce && !compact;
  // Animate a single fraction so the signature lands in the right place at either breakpoint.
  return (
    <motion.span
      key={home ? "intro" : "static"}
      className="block origin-center [--dx:calc(50vw-var(--spacing-gutter)-38.5px)] [--dy:calc(48svh-39px)] [--zoom:1.65] phone:[--dx:0px] phone:[--dy:calc(48svh-42px)] phone:[--zoom:2.3] [translate:calc(var(--dx)*var(--travel))_calc(var(--dy)*var(--travel))] scale-[calc(1+var(--zoom)*var(--travel))]"
      initial={intro ? { "--travel": 1 } : false}
      animate={{ "--travel": 0 }}
      transition={
        intro
          ? { delay: 1, duration: 0.62, ease: [0.65, 0, 0.23, 1] }
          : { duration: 0 }
      }
    >
      <motion.svg
        className="w-full overflow-visible"
        viewBox="0 0 185 80"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        whileHover={reduce ? undefined : { scale: 1.12 }}
        transition={{ ease, duration: 0.3 }}
      >
        <g transform="rotate(-7 92 40)">
          {strokes.map(({ width, delay, duration, d }) => (
            <motion.path
              key={d}
              d={d}
              strokeWidth={width}
              initial={
                intro ? { opacity: 0, pathLength: 0, pathSpacing: 2 } : false
              }
              animate={{ opacity: 1, pathLength: 1, pathSpacing: 2 }}
              transition={
                intro
                  ? {
                      delay,
                      duration,
                      ease: "easeOut",
                      opacity: { delay, duration: 0.01 },
                    }
                  : { duration: 0 }
              }
            />
          ))}
        </g>
      </motion.svg>
    </motion.span>
  );
}

export function Name() {
  const reduce = useReducedMotion();
  return (
    <h1
      aria-label={profile.name}
      className={
        display +
        " flex items-baseline justify-center overflow-hidden text-[clamp(48px,16vw,74px)] leading-none whitespace-nowrap phone:text-[clamp(58px,6.3vw,104px)]"
      }
    >
      {profile.name.split(" ").map((part, p) => (
        <span key={part} aria-hidden="true" className="not-first:ml-[0.18em]">
          {Array.from(part, (letter, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={reduce ? false : { opacity: 0, y: "115%", rotate: 5 }}
              animate={{ opacity: 1, y: "0%", rotate: 0 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { delay: 1.24 + (p * 6 + i) * 0.036, duration: 0.64, ease }
              }
            >
              {letter}
            </motion.span>
          ))}
        </span>
      ))}
      <motion.span
        aria-hidden="true"
        className="ml-[0.015em] inline-block text-accent"
        initial={reduce ? false : { opacity: 0, y: "-90%" }}
        animate={
          reduce
            ? { opacity: 1, y: "0%" }
            : { opacity: [0, 1, 1, 1], y: ["-90%", "0%", "-12%", "0%"] }
        }
        transition={
          reduce
            ? { duration: 0 }
            : {
                times: [0, 0.65, 0.8, 1],
                delay: 1.72,
                duration: 0.62,
                ease: "easeOut",
              }
        }
      >
        .
      </motion.span>
    </h1>
  );
}
