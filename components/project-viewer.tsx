"use client";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { works, profile, gallery, nav } from "@/lib/portfolio";
import { CloseButton, useWorkKeys } from "./controls";
import { Signature } from "./intro";
import { ProjectStory } from "./project-story";
import { pageWidth } from "./styles";
import { Button } from "./ui/button";

const pathFor = (slug: string) => "/projects/" + slug;
const ease = [0.22, 1, 0.36, 1] as const;
export function useOpenProject() {
  const pathname = usePathname();
  return works.find((item) => pathFor(item.slug) === pathname);
}

// Native history keeps the reel position, Works filters and focus intact.
// Normal links still support new tabs, sharing and server-rendered direct visits.
export function ProjectLink({
  slug,
  ...props
}: ComponentProps<"a"> & { slug: string }) {
  return (
    <a
      {...props}
      href={pathFor(slug)}
      onClick={(event) => {
        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.shiftKey ||
          event.ctrlKey ||
          event.altKey ||
          event.button !== 0
        )
          return;
        event.preventDefault();
        window.history.pushState(null, "", pathFor(slug));
      }}
    />
  );
}

export function ProjectOverlay() {
  const work = useOpenProject();
  return (
    <AnimatePresence>
      {work && <OverlayDialog slug={work.slug} />}
    </AnimatePresence>
  );
}

function OverlayDialog({ slug }: { slug: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <motion.dialog
      ref={ref}
      aria-label={gallery.preview}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-white text-body backdrop:bg-transparent"
      initial={reduce ? false : { y: "100%" }}
      animate={{ y: "0%" }}
      exit={{ y: reduce ? "0%" : "100%" }}
      transition={{ ease, duration: reduce ? 0 : 0.42 }}
      onCancel={(event) => {
        event.preventDefault();
        window.history.back();
      }}
    >
      <ProjectViewer initialSlug={slug} overlay />
    </motion.dialog>
  );
}

const slide = {
  enter: (by: number) => ({ x: by * 100 + "%" }),
  center: { x: "0%" },
  exit: (by: number) => ({ x: by * -100 + "%" }),
};
export function ProjectViewer({
  initialSlug,
  overlay = false,
}: {
  initialSlug: string;
  overlay?: boolean;
}) {
  const router = useRouter();
  const current = useOpenProject();
  const work = current ?? works.find((item) => item.slug === initialSlug)!;
  const reduce = useReducedMotion();
  const [direction, setDirection] = useState(1);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const close = () =>
    overlay ? window.history.back() : router.replace("/works");
  const move = (by: number) => {
    const next =
      works[(works.indexOf(work) + by + works.length) % works.length];
    setDirection(by);
    window.history.replaceState(null, "", pathFor(next.slug));
  };
  useWorkKeys(close, move);
  useEffect(() => {
    const oldTitle = document.title;
    document.title = work.name + " · " + profile.name;
    return () => {
      document.title = oldTitle;
    };
  }, [work]);
  return (
    <div
      data-project
      className="relative isolate h-dvh overflow-hidden bg-white"
    >
      <div
        className={
          pageWidth +
          " pointer-events-none absolute inset-x-0 top-0 z-10 flex h-19.5 max-w-370 items-center phone:h-21"
        }
      >
        <div tabIndex={-1} autoFocus className="sr-only" role="status">
          {work.name}
        </div>
        <CloseButton onClose={close} />
        <Link
          href="/"
          aria-label={nav.home}
          className="pointer-events-auto absolute left-1/2 w-19.25 -translate-x-1/2 text-accent phone:w-22.5"
        >
          <Signature compact />
        </Link>
      </div>
      {[-1, 1].map((by) => (
        <Button
          key={by}
          variant="secondary"
          size="icon-lg"
          aria-label={by < 0 ? gallery.previous : gallery.next}
          aria-keyshortcuts={by < 0 ? "ArrowLeft" : "ArrowRight"}
          onClick={() => move(by)}
          className={
            "absolute top-1/2 z-10 hidden -translate-y-1/2 tablet:inline-flex " +
            (by < 0 ? "left-[2.6vw]" : "right-[2.6vw]")
          }
        >
          {by < 0 ? (
            <ChevronLeft className="size-6 stroke-[1.5]" />
          ) : (
            <ChevronRight className="size-6 stroke-[1.5]" />
          )}
        </Button>
      ))}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={work.slug}
          className="absolute inset-0 overflow-x-hidden overflow-y-auto overscroll-contain bg-white [scrollbar-width:none]"
          variants={slide}
          initial="enter"
          animate="center"
          exit="exit"
          custom={direction}
          transition={{ ease, duration: reduce ? 0 : 0.52 }}
          onTouchStart={(event) => {
            const t = event.touches[0];
            touch.current =
              event.touches.length === 1
                ? { x: t.clientX, y: t.clientY }
                : null;
          }}
          onTouchCancel={() => {
            touch.current = null;
          }}
          onTouchEnd={(event) => {
            const start = touch.current;
            touch.current = null;
            if (
              !start ||
              event.touches.length ||
              (window.visualViewport?.scale ?? 1) !== 1
            )
              return;
            const t = event.changedTouches[0];
            const dx = t.clientX - start.x;
            if (
              Math.abs(dx) > 65 &&
              Math.abs(dx) > Math.abs(t.clientY - start.y) * 2
            )
              move(dx < 0 ? 1 : -1);
          }}
        >
          <ProjectStory work={work} move={move} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
