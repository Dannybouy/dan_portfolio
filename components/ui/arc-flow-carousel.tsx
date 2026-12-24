"use client";

import * as React from "react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const DRAG_SMOOTHING = 14;
const VELOCITY_WINDOW = 90;
const MAX_FLICK = 9;
/** How much slower a card follows per unit distance from the active one. */
const STAGGER_LAG_STRENGTH = 0.85;
/** Floor on a card's follow rate, as a fraction of the base rate, so far cards never stall. */
const MIN_FOLLOW_FRACTION = 0.6;

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (callback) => {
      if (typeof window === "undefined") return () => {};

      const mediaQueryList = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      );
      mediaQueryList.addEventListener("change", callback);

      return () => mediaQueryList.removeEventListener("change", callback);
    },
    () =>
      typeof window === "undefined"
        ? false
        : (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ??
          false),
    () => false,
  );
}

export interface ArcFlowCarouselOptions {
  /** Circle radius as a multiple of the container width. Bigger = flatter arc. */
  radiusRatio?: number;
  /** Card width as a fraction of the container width (clamped by min/max). */
  cardRatio?: number;
  minCardWidth?: number;
  maxCardWidth?: number;
  /** Card width / height ratio. */
  cardAspect?: number;
  /** 0 = cards touch edge to edge, positive = overlap, negative = gap. */
  overlap?: number;
  /** Vertical position of the leading card's centre when fitHeight is false. */
  arcOffset?: number;
  /** Automatically fit container height to the full visible semicircle so cards are never horizontally clipped. */
  fitHeight?: boolean;
  /** Top breathing room above the highest card when fitHeight is true (px). */
  topPadding?: number;
  /** Bottom breathing room below the lowest visible card corner when fitHeight is true (px). */
  bottomPadding?: number;
  /** Higher = the fan catches up to the pointer faster. */
  smoothing?: number;
  /** How far the fan travels per pixel dragged. */
  dragSensitivity?: number;
  /** Flick distance multiplier after release. */
  momentum?: number;
  /** Snap to the nearest card once the flick settles. */
  snap?: boolean;
  /** How wheel / trackpad input is consumed. */
  wheelControl?: "horizontal" | "both" | "off";
  /** Optional idle drift in rad/s. Defaults to 0 (no auto-scroll). */
  autoRotateSpeed?: number;
  /** Pause any idle drift while a pointer hovers the carousel. */
  pauseOnHover?: boolean;
  /** Shared surface color for the container and ground disc. */
  surfaceColor?: string;
}

interface ArcFlowLayout {
  radius: number;
  cardWidth: number;
  cardHeight: number;
  step: number;
  centerX: number;
  centerY: number;
  maxAngle: number;
}

interface ArcFlowCarouselContextValue extends Required<ArcFlowCarouselOptions> {
  reduceMotion: boolean;
  total: number;
  setTotal: React.Dispatch<React.SetStateAction<number>>;
  slotCount: number;
  setSlotCount: React.Dispatch<React.SetStateAction<number>>;
  rootRef: React.RefObject<HTMLElement | null>;
  stageRef: React.RefObject<HTMLDivElement | null>;
  discRef: React.RefObject<HTMLDivElement | null>;
  cardRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  innerRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  layoutRef: React.MutableRefObject<ArcFlowLayout>;
}

const ArcFlowCarouselContext =
  createContext<ArcFlowCarouselContextValue | null>(null);

function useArcFlowCarousel() {
  const context = useContext(ArcFlowCarouselContext);
  if (!context) {
    throw new Error(
      "useArcFlowCarousel must be used within an <ArcFlowCarousel />",
    );
  }
  return context;
}

function computeMaxVisibleY(
  width: number,
  cardWidth: number,
  cardHeight: number,
  radius: number,
  centerY: number,
) {
  const halfW = cardWidth / 2;
  const halfH = cardHeight / 2;
  const reach = Math.min(0.98, (width / 2 + cardWidth * 0.75) / radius);
  const limit = Math.asin(reach);
  let maxVisibleY = centerY - radius + halfH;

  const steps = 48;
  for (let s = 1; s <= steps; s += 1) {
    const a = (limit * s) / steps;
    const sin = Math.sin(a);
    const cos = Math.cos(a);
    const cx = width / 2 + radius * sin;
    const cy = centerY - radius * cos;

    const corners: [number, number][] = [
      [cx - halfW * cos + halfH * sin, cy - halfW * sin - halfH * cos],
      [cx + halfW * cos + halfH * sin, cy + halfW * sin - halfH * cos],
      [cx + halfW * cos - halfH * sin, cy + halfW * sin + halfH * cos],
      [cx - halfW * cos - halfH * sin, cy - halfW * sin + halfH * cos],
    ];

    for (let i = 0; i < 4; i += 1) {
      const [x1, y1] = corners[i];
      const [x2, y2] = corners[(i + 1) % 4];
      if (x1 <= width && y1 > maxVisibleY) maxVisibleY = y1;
      if ((x1 <= width && x2 > width) || (x2 <= width && x1 > width)) {
        const t = (width - x1) / (x2 - x1);
        const yAtEdge = y1 + t * (y2 - y1);
        if (yAtEdge > maxVisibleY) maxVisibleY = yAtEdge;
      }
    }
  }

  return maxVisibleY;
}

export type ArcFlowCarouselProps = React.ComponentProps<"section"> &
  ArcFlowCarouselOptions;

function ArcFlowCarousel({
  radiusRatio = 1.15,
  cardRatio = 0.21,
  minCardWidth = 150,
  maxCardWidth = 320,
  cardAspect = 0.62,
  overlap = -0.04,
  arcOffset = 0.5,
  fitHeight = true,
  topPadding = 20,
  bottomPadding = 16,
  smoothing = 5.5,
  dragSensitivity = 1.2,
  momentum = 1,
  snap = false,
  wheelControl = "horizontal",
  autoRotateSpeed = 0,
  pauseOnHover = true,
  surfaceColor = "transparent",
  className,
  style,
  children,
  ...props
}: ArcFlowCarouselProps) {
  const reduceMotion = usePrefersReducedMotion();
  const [total, setTotal] = useState(0);
  const [slotCount, setSlotCount] = useState(0);

  const rootRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const discRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const layoutRef = useRef<ArcFlowLayout>({
    radius: 900,
    cardWidth: 220,
    cardHeight: 330,
    step: 0.14,
    centerX: 0,
    centerY: 0,
    maxAngle: 1,
  });

  return (
    <ArcFlowCarouselContext.Provider
      value={{
        radiusRatio,
        cardRatio,
        minCardWidth,
        maxCardWidth,
        cardAspect,
        overlap,
        arcOffset,
        fitHeight,
        topPadding,
        bottomPadding,
        smoothing,
        dragSensitivity,
        momentum,
        snap,
        wheelControl,
        autoRotateSpeed,
        pauseOnHover,
        surfaceColor,
        reduceMotion,
        total,
        setTotal,
        slotCount,
        setSlotCount,
        rootRef,
        stageRef,
        discRef,
        cardRefs,
        innerRefs,
        layoutRef,
      }}
    >
      <section
        ref={rootRef}
        data-slot="arc-flow-carousel"
        className={cn(
          "relative w-full overflow-x-clip select-none",
          !fitHeight && "h-dvh overflow-hidden",
          className,
        )}
        style={{ backgroundColor: surfaceColor, ...style }}
        {...props}
      >
        {children}
      </section>
    </ArcFlowCarouselContext.Provider>
  );
}

function ArcFlowCarouselStage({
  className,
  style,
  "aria-label": ariaLabel = "Draggable image carousel",
  children,
  ...props
}: React.ComponentProps<"div">) {
  const {
    radiusRatio,
    cardRatio,
    minCardWidth,
    maxCardWidth,
    cardAspect,
    overlap,
    arcOffset,
    fitHeight,
    topPadding,
    bottomPadding,
    smoothing,
    dragSensitivity,
    momentum,
    snap,
    wheelControl,
    autoRotateSpeed,
    pauseOnHover,
    reduceMotion,
    total,
    slotCount,
    setSlotCount,
    rootRef,
    stageRef,
    discRef,
    cardRefs,
    innerRefs,
    layoutRef,
  } = useArcFlowCarousel();

  const currentRef = useRef(0);
  const targetRef = useRef(0);
  const slotOffsetsRef = useRef<number[]>([]);
  const draggingRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);
  const lastXRef = useRef(0);
  const samplesRef = useRef<{ t: number; value: number }[]>([]);
  const revealRef = useRef(reduceMotion ? 1 : 0);
  const revealStartRef = useRef(0);
  const wheelSettleRef = useRef(0);
  const hoveredRef = useRef(false);

  const measure = useCallback(() => {
    const stage = stageRef.current;
    if (!stage || !total) return;

    const width = stage.offsetWidth;
    const height = stage.offsetHeight;

    const cardWidth = gsap.utils.clamp(
      minCardWidth,
      maxCardWidth,
      width * cardRatio,
    );
    const cardHeight = cardWidth / cardAspect;
    const radius = Math.max(width * radiusRatio, cardWidth * 4.2);

    const step =
      (cardWidth * (1 - gsap.utils.clamp(-0.5, 0.85, overlap))) / radius;

    const centerX = width / 2;
    const centerY = fitHeight
      ? topPadding + cardHeight / 2 + radius
      : height * arcOffset + radius;
    const discRadius = radius - cardHeight * 0.66;

    if (fitHeight && rootRef.current) {
      const maxVisibleY = computeMaxVisibleY(
        width,
        cardWidth,
        cardHeight,
        radius,
        centerY,
      );
      const nextHeight = `${Math.ceil(maxVisibleY + bottomPadding)}px`;
      if (rootRef.current.style.height !== nextHeight) {
        rootRef.current.style.height = nextHeight;
      }
    }

    const reach = Math.min(1, (width / 2 + cardWidth * 1.2) / radius);
    const maxAngle = Math.asin(reach) + 0.12;

    layoutRef.current = {
      radius,
      cardWidth,
      cardHeight,
      step,
      centerX,
      centerY,
      maxAngle,
    };

    const disc = discRef.current;
    if (disc) {
      disc.style.width = `${discRadius * 2}px`;
      disc.style.height = `${discRadius * 2}px`;
      disc.style.left = `${centerX}px`;
      disc.style.top = `${centerY - discRadius}px`;
    }

    const needed = Math.ceil((maxAngle * 2) / step) + 2;
    setSlotCount((prev) => {
      const next = Math.max(total, Math.ceil(needed / total) * total);
      return next === prev ? prev : next;
    });
  }, [
    arcOffset,
    bottomPadding,
    cardAspect,
    cardRatio,
    discRef,
    fitHeight,
    layoutRef,
    maxCardWidth,
    minCardWidth,
    overlap,
    radiusRatio,
    rootRef,
    setSlotCount,
    stageRef,
    topPadding,
    total,
  ]);

  useIsomorphicLayoutEffect(() => {
    measure();

    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [measure, stageRef]);

  useEffect(() => {
    if (!total || !slotCount) return;

    const draw = (dt: number) => {
      const {
        radius,
        cardWidth,
        cardHeight,
        step,
        centerX,
        centerY,
        maxAngle,
      } = layoutRef.current;
      const span = slotCount * step;
      const half = span / 2;
      const reveal = revealRef.current;
      const rate = draggingRef.current
        ? DRAG_SMOOTHING
        : reduceMotion
          ? DRAG_SMOOTHING
          : smoothing;
      const useUnifiedOffset = reduceMotion;

      const slotOffsets = slotOffsetsRef.current;
      if (slotOffsets.length !== slotCount) {
        slotOffsets.length = slotCount;
        slotOffsets.fill(currentRef.current);
      }

      for (let i = 0; i < slotCount; i += 1) {
        const card = cardRefs.current[i];
        if (!card) continue;

        if (useUnifiedOffset) {
          slotOffsets[i] = currentRef.current;
        } else {
          let rankAngle = (i * step - slotOffsets[i]) % span;
          if (rankAngle < -half) rankAngle += span;
          else if (rankAngle >= half) rankAngle -= span;
          const distanceFactor = gsap.utils.clamp(
            0,
            1,
            Math.abs(rankAngle) / maxAngle,
          );

          const followRate = Math.max(
            rate * (1 - distanceFactor * STAGGER_LAG_STRENGTH),
            rate * MIN_FOLLOW_FRACTION,
          );
          const followLerp = 1 - Math.exp(-followRate * dt);
          slotOffsets[i] += (currentRef.current - slotOffsets[i]) * followLerp;
        }

        let baseAngle = (i * step - slotOffsets[i]) % span;
        if (baseAngle < -half) baseAngle += span;
        else if (baseAngle >= half) baseAngle -= span;

        if (Math.abs(baseAngle) > maxAngle) {
          if (card.style.display !== "none") card.style.display = "none";
          continue;
        }
        if (card.style.display === "none") card.style.display = "";

        const x = centerX + radius * Math.sin(baseAngle) - cardWidth / 2;
        const y = centerY - radius * Math.cos(baseAngle) - cardHeight / 2;

        card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${baseAngle}rad)`;
        card.style.width = `${cardWidth}px`;
        card.style.height = `${cardHeight}px`;
        card.style.zIndex = `${Math.round((baseAngle + half) * 1000)}`;

        const inner = innerRefs.current[i];
        if (inner && reveal < 1) {
          const delay = Math.min(1, Math.abs(baseAngle) / maxAngle) * 0.45;
          const p = gsap.utils.clamp(0, 1, (reveal - delay) / (1 - delay || 1));
          const eased = 1 - Math.pow(1 - p, 3);
          inner.style.opacity = `${eased}`;
          inner.style.transform = `translate3d(0, ${(1 - eased) * cardHeight * 0.35}px, 0)`;
        } else if (inner && inner.style.opacity !== "1") {
          inner.style.opacity = "1";
          inner.style.transform = "translate3d(0, 0, 0)";
        }
      }
    };

    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime, 50) / 1000;
      const rate = draggingRef.current
        ? DRAG_SMOOTHING
        : reduceMotion
          ? DRAG_SMOOTHING
          : smoothing;
      const lerp = 1 - Math.exp(-rate * dt);

      const delta = targetRef.current - currentRef.current;
      currentRef.current += delta * lerp;

      if (Math.abs(delta) < 0.00002) currentRef.current = targetRef.current;

      if (revealRef.current < 1) {
        const now = performance.now();
        if (!revealStartRef.current) revealStartRef.current = now;
        revealRef.current = Math.min(1, (now - revealStartRef.current) / 1100);
      }

      if (
        autoRotateSpeed &&
        !reduceMotion &&
        !draggingRef.current &&
        !(pauseOnHover && hoveredRef.current)
      ) {
        targetRef.current += autoRotateSpeed * dt;
      }

      draw(dt);
    };

    draw(1);
    gsap.ticker.add(tick);

    return () => gsap.ticker.remove(tick);
  }, [
    autoRotateSpeed,
    cardRefs,
    innerRefs,
    layoutRef,
    pauseOnHover,
    reduceMotion,
    slotCount,
    smoothing,
    total,
  ]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !total) return;

    const pushSample = () => {
      const now = performance.now();
      const samples = samplesRef.current;
      samples.push({ t: now, value: targetRef.current });
      while (samples.length > 2 && now - samples[0].t > VELOCITY_WINDOW) {
        samples.shift();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      draggingRef.current = true;
      pointerIdRef.current = e.pointerId;
      lastXRef.current = e.clientX;
      samplesRef.current = [{ t: performance.now(), value: targetRef.current }];
      targetRef.current = currentRef.current;
      stage.setPointerCapture(e.pointerId);
      stage.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!draggingRef.current || e.pointerId !== pointerIdRef.current) return;
      const dx = e.clientX - lastXRef.current;
      lastXRef.current = e.clientX;
      targetRef.current -= (dx * dragSensitivity) / layoutRef.current.radius;
      pushSample();
    };

    const endDrag = (e: PointerEvent) => {
      if (!draggingRef.current || e.pointerId !== pointerIdRef.current) return;
      draggingRef.current = false;
      pointerIdRef.current = null;
      stage.style.cursor = "grab";
      if (stage.hasPointerCapture(e.pointerId)) {
        stage.releasePointerCapture(e.pointerId);
      }

      pushSample();

      const { step } = layoutRef.current;
      let projected = targetRef.current;

      if (!reduceMotion) {
        const samples = samplesRef.current;
        const first = samples[0];
        const last = samples[samples.length - 1];
        const dt = last && first ? (last.t - first.t) / 1000 : 0;

        if (dt > 0.008) {
          const velocity = (last.value - first.value) / dt;
          const flick =
            gsap.utils.clamp(-MAX_FLICK, MAX_FLICK, velocity / smoothing) *
            momentum;
          projected = targetRef.current + flick;
        }
      }

      targetRef.current = snap ? gsap.utils.snap(step, projected) : projected;
      samplesRef.current = [];
    };

    const onWheel = (e: WheelEvent) => {
      if (wheelControl === "off") return;
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (wheelControl === "horizontal" && !horizontal) return;

      const delta = horizontal ? e.deltaX : e.deltaY;
      e.preventDefault();
      targetRef.current += (delta * dragSensitivity) / layoutRef.current.radius;

      if (snap) {
        window.clearTimeout(wheelSettleRef.current);
        wheelSettleRef.current = window.setTimeout(() => {
          targetRef.current = gsap.utils.snap(
            layoutRef.current.step,
            targetRef.current,
          );
        }, 140);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const { step } = layoutRef.current;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        targetRef.current += step;
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        targetRef.current -= step;
      }
    };

    const onPointerEnter = () => {
      hoveredRef.current = true;
    };
    const onPointerLeave = () => {
      hoveredRef.current = false;
    };

    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
    stage.addEventListener("pointerenter", onPointerEnter);
    stage.addEventListener("pointerleave", onPointerLeave);
    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("keydown", onKeyDown);

    return () => {
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", endDrag);
      stage.removeEventListener("pointercancel", endDrag);
      stage.removeEventListener("pointerenter", onPointerEnter);
      stage.removeEventListener("pointerleave", onPointerLeave);
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(wheelSettleRef.current);
    };
  }, [
    dragSensitivity,
    layoutRef,
    momentum,
    reduceMotion,
    smoothing,
    snap,
    stageRef,
    total,
    wheelControl,
  ]);

  return (
    <div
      ref={stageRef}
      data-slot="arc-flow-carousel-stage"
      tabIndex={0}
      role="region"
      aria-label={ariaLabel}
      className={cn("absolute inset-0 cursor-grab outline-none", className)}
      style={{ touchAction: "pan-y", ...style }}
      {...props}
    >
      {children}
    </div>
  );
}

function ArcFlowCarouselDisc({
  className,
  style,
  ...props
}: React.ComponentProps<"div">) {
  const { discRef, surfaceColor } = useArcFlowCarousel();
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        ref={discRef}
        data-slot="arc-flow-carousel-disc"
        className={cn(
          "pointer-events-none absolute -translate-x-1/2 rounded-full",
          className,
        )}
        style={{
          backgroundColor: surfaceColor,
          boxShadow: "none",
          ...style,
        }}
        {...props}
      />
    </div>
  );
}

function ArcFlowCarouselContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const { setTotal, slotCount, cardRefs, innerRefs, reduceMotion } =
    useArcFlowCarousel();
  const items = React.Children.toArray(children);
  const itemCount = items.length;

  useIsomorphicLayoutEffect(() => {
    setTotal(itemCount);
  }, [itemCount, setTotal]);

  if (!itemCount) return null;

  const effectiveSlotCount = Math.max(slotCount, itemCount);

  return (
    <>
      {Array.from({ length: effectiveSlotCount }, (_, i) => (
        <div
          key={i}
          data-slot="arc-flow-carousel-slot"
          ref={(el) => {
            cardRefs.current[i] = el;
          }}
          className="absolute top-0 left-0 will-change-transform"
          style={{ display: "none" }}
        >
          <div
            ref={(el) => {
              innerRefs.current[i] = el;
            }}
            className="h-full w-full"
            style={{ opacity: reduceMotion ? 1 : 0 }}
          >
            {items[i % itemCount]}
          </div>
        </div>
      ))}
    </>
  );
}

function ArcFlowCarouselItem({
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="arc-flow-carousel-item"
      className={cn(
        "relative h-full w-full overflow-hidden rounded-[14px] bg-soft",
        className,
      )}
      style={{
        boxShadow:
          "0 18px 38px -14px rgba(0,0,0,0.22), 0 2px 6px rgba(0,0,0,0.08)",
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

function ArcFlowCarouselImage({
  className,
  alt = "",
  ...props
}: React.ComponentProps<"img">) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      data-slot="arc-flow-carousel-image"
      alt={alt}
      draggable={false}
      className={cn(
        "pointer-events-none block h-full w-full object-cover select-none",
        className,
      )}
      {...props}
    />
  );
}

export {
  ArcFlowCarousel,
  ArcFlowCarouselStage,
  ArcFlowCarouselDisc,
  ArcFlowCarouselContent,
  ArcFlowCarouselItem,
  ArcFlowCarouselImage,
  useArcFlowCarousel,
};
