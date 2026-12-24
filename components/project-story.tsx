"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Github, Globe, Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { gallery, profile, type Work, type StoryBlock } from "@/lib/portfolio";
import { Button } from "./ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { Cover } from "./cover";
import { Signature } from "./intro";
import { display, row } from "./styles";

const isVideoLink = (href: string) => /youtube\.com|youtu\.be|vimeo\.com/i.test(href);

const ease = [0.22, 1, 0.36, 1] as const;
function ProjectTitle({ work }: { work: Work }) {
  const reduce = useReducedMotion();
  return (
    <div className="flex items-center gap-3">
      {work.site && (
        <Image
          src={work.site.icon}
          alt=""
          width={45}
          height={45}
          unoptimized
          className="size-[45px] shrink-0 rounded-xl bg-soft object-contain p-1.5"
        />
      )}
      <h1
        aria-label={work.name}
        className={
          display +
          " flex flex-wrap gap-x-[.15em] text-[clamp(34px,11.6vw,46px)] leading-[.96] tablet:text-[clamp(50px,5.6vw,64px)]"
        }
      >
        {work.name.split(" ").map((word, w) => (
          <span
            className="inline-flex overflow-hidden"
            aria-hidden="true"
            key={w}
          >
            {[...word].map((letter, i) => (
              <motion.span
                key={i}
                initial={reduce ? false : { y: "100%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.4,
                  ease,
                  delay: reduce ? 0 : w * 0.08 + i * 0.022,
                }}
              >
                {letter}
              </motion.span>
            ))}
          </span>
        ))}
      </h1>
    </div>
  );
}

function Media({ media }: { media: NonNullable<StoryBlock["media"]> }) {
  const shape = media.portrait
    ? "mx-auto w-[min(52vw,270px)] rounded-[12%/5.54%]"
    : "w-full rounded-2xl";
  return (
    <figure>
      {media.kind === "video" ? (
        <video
          className={shape}
          src={media.path}
          poster={media.path.replace(/\.mp4$/, ".webp")}
          autoPlay
          muted
          playsInline
          loop
          preload="metadata"
          aria-label={media.label}
        />
      ) : (
        <a href={media.path} target="_blank" rel="noreferrer" className="block">
          <Image
            className={shape + " h-auto ring-1 ring-black/5"}
            src={media.path}
            width={media.portrait ? 430 : 1200}
            height={media.portrait ? 932 : 760}
            unoptimized
            alt={media.label}
          />
        </a>
      )}
      <figcaption className="mt-5 text-center text-[15px] text-muted">
        {media.label}
      </figcaption>
    </figure>
  );
}

export function ProjectStory({
  work,
  move,
}: {
  work: Work;
  move: (by: number) => void;
}) {
  const reduce = useReducedMotion();
  const { site, study, link, repo } = work;
  const year = study?.year ?? site?.year;
  const stack = study?.stack ?? site?.stack;
  const tools = stack
    ?.split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  return (
    <>
      <article className="mx-auto w-[calc(100%-40px)] max-w-[600px] pt-[114px] leading-[25px] tablet:w-[calc(100%-208px)] tablet:max-w-[864px] tablet:pt-[184px]">
      <section
        className={
          "grid items-center gap-6 tablet:justify-between tablet:gap-10 " +
          (site
            ? "tablet:grid-cols-[minmax(0,440px)_min(25vw,270px)]"
            : "tablet:grid-cols-[.9fr_1fr]")
        }
      >
        <motion.div
          initial={reduce ? false : { y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease }}
          className={site ? "tablet:-translate-y-6" : ""}
        >
          <p className="mb-4 text-xs tracking-[.08em] text-muted uppercase phone:text-sm">
            {study?.role ?? site?.role ?? gallery.workType} / {work.category}
          </p>
          <ProjectTitle work={work} />
          <p className="mt-4 tablet:mt-2.5">{work.intro}</p>
          {year && (
            <p className="mt-2.5 text-sm tracking-[.08em] text-muted">{year}</p>
          )}
          {tools && tools.length > 0 && (
            <ul
              className="mt-4 flex flex-wrap gap-1.5"
              aria-label={gallery.tools}
            >
              {tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full bg-soft px-3 py-1 text-xs font-medium leading-[1.45] text-body"
                >
                  {tool}
                </li>
              ))}
            </ul>
          )}
          {(link || repo) && (
            <TooltipProvider delayDuration={180}>
              <div className="mt-4 flex items-center gap-2">
                {link && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="secondary" size="icon" asChild>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={link.label}
                        >
                          {isVideoLink(link.href) ? (
                            <Play className="size-[17px] stroke-[1.7]" />
                          ) : (
                            <Globe className="size-[18px] stroke-[1.7]" />
                          )}
                        </a>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">{link.label}</TooltipContent>
                  </Tooltip>
                )}
                {repo && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="secondary" size="icon" asChild>
                        <a
                          href={repo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={gallery.source}
                        >
                          <Github className="size-[18px] stroke-[1.7]" />
                        </a>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      {gallery.source}
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>
            </TooltipProvider>
          )}
        </motion.div>
        <motion.div
          className="min-w-0"
          initial={reduce ? false : { x: "28%", opacity: 0 }}
          animate={{ x: "0%", opacity: 1 }}
          transition={{ duration: 0.68, ease }}
        >
          {site ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              poster={"/showcase/" + site.key + ".webp"}
              src={"/showcase/" + site.key + ".mp4"}
              className="mx-auto aspect-430/932 w-[min(60vw,270px)] rounded-[12%/5.54%] ring-1 ring-black/5"
              aria-label={work.name + " · " + gallery.mobile}
            />
          ) : (
            study && <Cover project={study} />
          )}
        </motion.div>
      </section>
      <div className="mt-14 space-y-14 tablet:mt-[120px] tablet:space-y-20">
        {work.blocks.map(({ title, paragraphs, media }, i) => (
          <section
            key={i}
            className={
              "grid items-center gap-7 " +
              (media?.portrait && paragraphs
                ? "tablet:grid-cols-[minmax(0,440px)_270px] tablet:justify-between"
                : "")
            }
          >
            {(title || paragraphs) && (
              <div className="max-w-[780px] space-y-2">
                {title && <h2 className="font-medium text-ink">{title}</h2>}
                {paragraphs?.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            )}
            {media && <Media media={media} />}
          </section>
        ))}
      </div>
      <nav className="mt-16 flex justify-between gap-2 tablet:hidden [&_button]:h-11 max-[360px]:[&_button]:gap-1 max-[360px]:[&_button]:px-2 max-[360px]:[&_button]:text-xs">
        <Button variant="secondary" onClick={() => move(-1)}>
          <ChevronLeft />
          {gallery.previous}
        </Button>
        <Button variant="secondary" onClick={() => move(1)}>
          {gallery.next}
          <ChevronRight />
        </Button>
      </nav>
      </article>
      <footer className="mx-auto mt-[90px] w-[calc(100%-40px)] max-w-[1480px] pb-7 phone:mt-[116px] phone:w-[87.5%]">
        <div className={row}>
          <span className="w-[60px] text-accent phone:w-[72px]">
            <Signature compact />
          </span>
          <span className="text-[13px] text-muted phone:text-base">
            © {new Date().getFullYear()} {profile.name}
          </span>
        </div>
      </footer>
    </>
  );
}
