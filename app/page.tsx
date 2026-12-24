import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { columns, pageWidth, cardTitle, softButton } from "@/components/styles";
import { InlineBadge } from "@/components/inline-badge";
import { Name, Reveal } from "@/components/intro";
import { Rail } from "@/components/work";
import { Cover } from "@/components/cover";
import { ProjectLink, ProjectOverlay } from "@/components/project-viewer";
import { profile, homeCopy } from "@/lib/portfolio";

const homeText =
  "mx-auto mt-14 w-[calc(100%-40px)] max-w-[626px] space-y-[26px] leading-[25px] phone:mt-20";

export default function Home() {
  return (
    <>
      <section className="text-center py-24">
        <Name />
        <Reveal delay={1.62} className="text-lg">
          <p>{profile.title}</p>
        </Reveal>
      </section>
      <Reveal delay={1.69} duration={1}>
        <Rail />
      </Reveal>
      <Reveal>
        <section id="about" className={homeText + " mb-14 phone:mb-20"}>
          {homeCopy.intro.map((paragraph, index) => (
            <p key={index}>
              {paragraph.map((part) =>
                typeof part === "string" ? (
                  part
                ) : (
                  <InlineBadge key={part.label} badge={part} />
                ),
              )}
            </p>
          ))}
          <Link className={softButton} href="/about">
            {homeCopy.about}
          </Link>
        </section>
        <section id="work">
          <Rail wide />
          <Link href="/works" className={softButton + " mx-auto mt-6 flex!"}>
            {homeCopy.works}
          </Link>
        </section>
        <div className={homeText}>
          {homeCopy.notes.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <section
          className={pageWidth + " mt-28 max-w-280 phone:mt-[140px]"}
          aria-labelledby="notes-title"
        >
          <h2
            id="notes-title"
            className="mb-8 text-center font-medium text-ink"
          >
            {homeCopy.notesTitle}
          </h2>
          <div className={columns}>
            {homeCopy.featured.map((p) => (
              <ProjectLink className="group/project" key={p.slug} slug={p.slug}>
                <Cover project={p} />
                <h3 className={cardTitle}>
                  {p.name}
                  <ArrowUpRight />
                </h3>
                <p>{p.intro}</p>
              </ProjectLink>
            ))}
          </div>
        </section>
      </Reveal>
      <ProjectOverlay />
    </>
  );
}
