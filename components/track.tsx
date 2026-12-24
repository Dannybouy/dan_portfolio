"use client";
import { animate, motion, useMotionValue } from "framer-motion";
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";

const manualQuery =
  "(max-width: 720px), (pointer: coarse), (prefers-reduced-motion: reduce)";
function subscribe(notify: () => void) {
  const query = window.matchMedia(manualQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}
const isManual = () => window.matchMedia(manualQuery).matches;

type TrackProps = {
  wide: boolean;
  paused: boolean;
  children: (duplicate: boolean) => ReactNode;
};

export function Track({ wide, paused, children }: TrackProps) {
  const manual = useSyncExternalStore(subscribe, isManual, () => true);
  const x = useMotionValue("0%");
  const animation = useRef<ReturnType<typeof animate> | null>(null);
  useEffect(() => {
    if (manual) return;
    // One cycle moves exactly one of three equally sized copies.
    const controls = animate(x, ["0%", "-33.333333%"], {
      duration: wide ? 115 : 78,
      repeat: Infinity,
      ease: "linear",
    });
    animation.current = controls;
    return () => {
      controls.stop();
      animation.current = null;
      x.set("0%");
    };
  }, [manual, wide, x]);
  useEffect(() => {
    if (paused) animation.current?.pause();
    else animation.current?.play();
  }, [manual, paused, wide]);
  const width = manual
    ? wide
      ? "[--card:min(83vw,610px)]"
      : "[--card:clamp(189px,51vw,304px)]"
    : wide
      ? "[--card:62vw] tablet:[--card:clamp(440px,45vw,750px)]"
      : "[--card:32vw] tablet:[--card:clamp(225px,24vw,410px)]";
  return (
    <div
      className={
        "py-[5px] " +
        (manual
          ? "snap-x snap-mandatory scroll-px-gutter overflow-x-auto [scrollbar-width:none]"
          : "overflow-clip has-focus-visible:overflow-auto")
      }
    >
      <motion.div
        style={{ x }}
        className={[
          "flex w-max",
          width,
          manual
            ? "pl-gutter [--gap:16px]"
            : "-ml-[4vw] [--gap:clamp(22px,2.5vw,48px)] has-focus-visible:ml-gutter has-focus-visible:transform-none!",
        ].join(" ")}
      >
        {(manual ? [0] : [0, 1, 2]).map((n) => (
          <div
            key={n}
            aria-hidden={n !== 0}
            className="flex w-max gap-(--gap) pr-(--gap)"
          >
            {children(n !== 0)}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
