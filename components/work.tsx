"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, ArrowUpRight, Search } from "lucide-react";
import { gallery, sites, type Site, projects } from "@/lib/portfolio";
import { ProjectLink, ProjectOverlay, useOpenProject } from "./project-viewer";
import { Track } from "./track";
import {
  cardTitle,
  columns,
  detail,
  iconButton,
  row,
  softButton,
  subheading,
} from "./styles";
import { Cover } from "./cover";

const captionStyle =
  cardTitle +
  " justify-between max-tablet:flex-wrap max-tablet:gap-x-3 max-tablet:gap-y-[3px] max-tablet:text-[18px]";
const tab = " aria-pressed:bg-ink aria-pressed:text-white";
function Walkthrough({ path, paused }: { path: string; paused: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current!;
    // The scrolling strips repeat their cards. Only load visible copies.
    const observer = new IntersectionObserver(([entry]) => {
      if (paused || !entry.isIntersecting) {
        video.pause();
        return;
      }
      if (!video.hasAttribute("src")) video.src = path + ".mp4";
      video.muted = true;
      void video.play().catch(() => {
        // Leave the poster available if the browser blocks autoplay.
      });
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [path, paused]);

  return (
    <video
      ref={ref}
      className="absolute inset-0 size-full object-cover"
      autoPlay={!paused}
      loop
      muted
      playsInline
      preload="none"
      poster={path + ".webp"}
      aria-hidden="true"
    />
  );
}

function Preview({
  site,
  wide,
  duplicate = false,
  caption = false,
  paused = false,
}: {
  site: Site;
  wide: boolean;
  duplicate?: boolean;
  caption?: boolean;
  paused?: boolean;
}) {
  const path = "/showcase/" + site.key + (wide ? "-wide" : "");
  return (
    <ProjectLink
      slug={site.slug}
      className={
        "group block min-w-0 text-left " +
        (caption ? "" : "w-(--card) flex-none snap-start")
      }
      tabIndex={duplicate ? -1 : 0}
      aria-label={gallery.preview + " " + site.name}
    >
      <span
        className={
          "relative isolate block overflow-hidden bg-soft after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_#0000000d] " +
          (wide
            ? "aspect-8/5 rounded-[15px] phone:rounded-[22px]"
            : "aspect-430/932 rounded-[12%/5.54%]")
        }
      >
        <Walkthrough path={path} paused={paused} />
        <span className="absolute bottom-[18px] left-1/2 flex -translate-x-1/2 translate-y-3 items-center gap-[7px] rounded-full bg-[#18181adc] px-[17px] py-[11px] text-[14px] whitespace-nowrap text-white opacity-0 transition duration-300 ease-out-quart group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <ArrowUpRight size={15} />
          {site.name}
        </span>
      </span>
      {caption && (
        <span className={captionStyle}>
          {site.name}
          <small className={detail}>{site.type}</small>
        </span>
      )}
    </ProjectLink>
  );
}

export function Rail({ wide = false }: { wide?: boolean }) {
  const selected = useOpenProject();
  const [paused, setPaused] = useState(false);
  return (
    <section aria-label={wide ? gallery.desktop : gallery.mobile}>
      <Track wide={wide} paused={paused || !!selected}>
        {(duplicate) =>
          sites.map((site) => (
            <Preview
              site={site}
              wide={wide}
              key={site.key}
              duplicate={duplicate}
              paused={paused || !!selected}
            />
          ))
        }
      </Track>
      <div className="mx-auto mt-[18px] flex items-center justify-center gap-2 text-[14px] text-muted">
        <button
          aria-label={paused ? gallery.play : gallery.pause}
          className={iconButton + " size-8 bg-soft [&>svg]:size-3.5"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
        <span>{gallery.open}</span>
      </div>
    </section>
  );
}

const { categories } = gallery;
export function Works() {
  const selected = useOpenProject();
  const [category, setCategory] = useState(categories[0]);
  const [search, setSearch] = useState("");
  function matches(...fields: string[]) {
    return fields.join(" ").toLowerCase().includes(search.trim().toLowerCase());
  }
  const filtered = sites.filter(
    (s) => category !== categories[2] && matches(s.name, s.type, s.detail),
  );
  const studies = projects.filter(
    (p) =>
      category !== categories[1] &&
      matches(p.name, p.category, p.stack, p.intro),
  );
  return (
    <>
      <div
        className={
          row +
          " mt-9 mb-[26px] flex-wrap max-phone:justify-center phone:mt-[60px]"
        }
      >
        <div className="flex items-center gap-1 phone:gap-2">
          {categories.map((label) => (
            <button
              key={label}
              className={softButton + tab + " max-phone:px-3!"}
              aria-pressed={category === label}
              onClick={() => setCategory(label)}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 rounded-full bg-soft px-4 py-[11px] text-[15px] focus-within:ring-2 focus-within:ring-accent max-phone:w-full">
          <Search size={17} />
          <input
            type="search"
            className="min-w-0 w-full outline-none!"
            placeholder={gallery.search}
            aria-label={gallery.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>
      {filtered.length > 0 && (
        <div className={columns}>
          {filtered.map((site) => (
            <Preview
              caption
              wide
              paused={!!selected}
              site={site}
              key={site.key}
            />
          ))}
        </div>
      )}
      {studies.length > 0 && (
        <>
          <h2 className={subheading + " mt-[90px] mb-[30px]"}>
            {categories[2]}
            <span className="text-accent">.</span>
          </h2>
          <div className={columns}>
            {studies.map((p) => (
              <ProjectLink className="group/project" slug={p.slug} key={p.slug}>
                <Cover project={p} />
                <span className={captionStyle}>
                  {p.name}
                  <small className={detail}>{p.category}</small>
                </span>
              </ProjectLink>
            ))}
          </div>
        </>
      )}
      {!filtered.length && !studies.length && (
        <div className="mx-auto my-[120px] text-center" role="status">
          {gallery.empty}{" "}
          <button
            className={softButton}
            onClick={() => {
              setSearch("");
              setCategory(categories[0]);
            }}
          >
            {gallery.reset}
          </button>
        </div>
      )}

      <ProjectOverlay />
    </>
  );
}
