import { readingWidth, title } from "@/components/styles";
import {
  ArcFlowCarousel,
  ArcFlowCarouselStage,
  ArcFlowCarouselContent,
  ArcFlowCarouselItem,
  ArcFlowCarouselImage,
} from "@/components/ui/arc-flow-carousel";
import { about, nav, roles } from "@/lib/portfolio";

export const metadata = { title: nav.about };

export default function About() {
  return (
    <article className="relative pt-[42px] phone:pt-16">
      <h1 className={title}>
        {nav.about}
        <span className="text-accent">.</span>
      </h1>

      <ArcFlowCarousel
        autoRotateSpeed={0}
        radiusRatio={1.35}
        cardRatio={0.21}
        minCardWidth={160}
        maxCardWidth={255}
        cardAspect={0.72}
        overlap={-0.04}
        className="mt-6 min-h-[260px] phone:mt-8 phone:min-h-[320px] xl:min-h-[480px]"
      >
        <ArcFlowCarouselStage aria-label="Photos of Daniel Okpara">
          <ArcFlowCarouselContent>
            {about.photos.map(([id, alt]) => (
              <ArcFlowCarouselItem key={id}>
                <ArcFlowCarouselImage
                  src={`/images/${id}.webp`}
                  alt={String(alt)}
                />
              </ArcFlowCarouselItem>
            ))}
          </ArcFlowCarouselContent>
        </ArcFlowCarouselStage>
      </ArcFlowCarousel>

      <div
        className={
          readingWidth +
          " relative z-10 mt-2 text-[16px] leading-[1.65] tracking-[-0.015em] text-[#424245] phone:mt-0 tablet:-mt-8 lg:-mt-12 xl:-mt-20 2xl:-mt-28 phone:text-[17px] [&_p+p]:mt-6"
        }
      >
        {about.interests.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>

      <section
        aria-labelledby="experiences-heading"
        className={readingWidth + " mt-14 phone:mt-16"}
      >
        <h2
          id="experiences-heading"
          className="mb-3 text-[13px] font-normal text-muted"
        >
          {about.experiencesTitle}
        </h2>
        <ol className="text-[15px] leading-[1.55] phone:text-[16px]">
          {roles.map((job) => (
            <li
              key={`${job.company}-${job.dates}`}
              className="grid grid-cols-1 gap-x-8 gap-y-0.5 border-b border-line py-3.5 phone:grid-cols-[185px_1fr]"
            >
              <span className="text-muted">{job.dates}</span>
              <span>
                <span className="font-medium text-ink">{job.role}</span>{" "}
                <span className="text-muted">{job.company}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
