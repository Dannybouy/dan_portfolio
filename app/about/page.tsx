import {
  readingWidth,
  title,
  subheading,
  row,
  softButton,
  detail,
} from "@/components/styles";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Back } from "@/components/controls";
import { about, nav, roles } from "@/lib/portfolio";

export const metadata = { title: nav.about };
export default function About() {
  return (
    <article className="relative pt-[42px] phone:pt-16">
      <Back inset />
      <h1 className={title}>
        {nav.about}
        <span className="text-accent">.</span>
      </h1>
      <div
        className={
          readingWidth +
          " mt-[35px] mb-[70px] text-[clamp(19px,1.65vw,24px)] leading-[1.55] tracking-[-0.032em] text-[#424245] phone:mt-[55px] phone:mb-[90px] [&_p+p]:mt-[1.18em]"
        }
      >
        <Image
          src={about.portrait}
          alt={about.portraitAlt}
          width={680}
          height={480}
          className="mb-[42px] h-[clamp(310px,38vw,500px)] w-full rounded-3xl object-cover object-[center_34%]"
          priority
        />
        {about.bio.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <h2 className={subheading + " mt-[74px] mb-7"}>
          {about.interestsTitle}
          <span className="text-accent">.</span>
        </h2>
        {about.interests.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      <div className="flex snap-x gap-5 overflow-x-auto px-[3vw] [scrollbar-width:thin]">
        {about.photos.map(([id, alt]) => (
          <Image
            key={id}
            className="aspect-4/5 h-auto w-[max(225px,23.5vw-15px)] shrink-0 snap-center rounded-3xl object-cover"
            src={"/images/" + id + ".webp"}
            alt={String(alt)}
            width={450}
            height={550}
          />
        ))}
      </div>
      <div
        className={
          readingWidth +
          " mt-[95px] text-[17px] leading-[1.55] tracking-[-0.032em] text-[#424245] max-phone:mt-[35px] max-phone:mb-[70px]"
        }
      >
        <div className={row + " flex-wrap max-phone:gap-y-[5px]"}>
          <h2 className={subheading}>
            {nav.experience}
            <span className="text-accent">.</span>
          </h2>
          <Link className={softButton} href="/resume">
            {nav.resume} <ArrowUpRight size={17} />
          </Link>
        </div>
        {roles.map((job) => (
          <section key={job.company} className="mt-8 border-t border-line pt-6">
            <div className={row + " flex-wrap max-phone:gap-y-[5px]"}>
              <h3 className="text-[21px] font-semibold text-ink">
                {job.company}
              </h3>
              <small className={detail}>{job.dates}</small>
            </div>
            <strong className="text-[15px] font-[450] text-muted">
              {job.role}
            </strong>
            <p className="mt-2.5">{job.text}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
