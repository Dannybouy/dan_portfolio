import { pageWidth, display, row } from "@/components/styles";
import { PrintResume } from "@/components/controls";
import {
  email,
  github,
  linkedin,
  profile,
  nav,
  resume,
  roles,
} from "@/lib/portfolio";

export const metadata = { title: nav.resume };

const sectionTitle =
  "mt-9 mb-[18px] border-b border-line text-[34px] leading-tight font-bold print:mt-[11pt] print:mb-[4pt] print:text-[15pt]";
export default function Resume() {
  return (
    <article
      className={
        pageWidth +
        " mt-[60px] max-w-[760px] [&_p]:mt-[0.45em] print:m-0 print:w-full print:text-[10pt] print:leading-[1.28] print:text-black print:[&_p]:mt-[3pt]"
      }
    >
      <div className={row + " mb-2.5 flex-wrap print:mb-[6pt]"}>
        <h1
          className={
            display +
            " text-[clamp(46px,4.5vw,62px)] leading-[1.15] print:text-[29pt]"
          }
        >
          {profile.name}
        </h1>
        <PrintResume />
      </div>
      <p>
        {profile.title} · {profile.location}
      </p>
      <div className="mt-3 flex flex-wrap gap-x-[22px] gap-y-2 underline print:mt-[3pt]">
        <a href={"mailto:" + email}>{email}</a>
        <a href={github}>{nav.github}</a>
        <a href={linkedin}>{nav.linkedin}</a>
      </div>
      <h2 className={sectionTitle}>{resume.profileTitle}</h2>
      <p>{resume.summary}</p>
      <h2 className={sectionTitle}>{nav.experience}</h2>
      {roles.map((job) => (
        <section
          className="mb-5 print:mb-[6pt] print:break-inside-avoid"
          key={job.company}
        >
          <h3 className="flex flex-wrap items-center justify-between gap-x-[15px] text-[1.17em] font-semibold">
            {job.company} <small className="font-normal">{job.dates}</small>
          </h3>
          <strong>{job.role}</strong>
          <p>{job.text}</p>
        </section>
      ))}
      <h2 className={sectionTitle}>{resume.projectsTitle}</h2>
      {resume.selected.map((p) => (
        <p key={p.slug}>
          <strong>{p.name}</strong> · {p.intro} {p.stack}.
        </p>
      ))}
      <h2 className={sectionTitle}>{resume.educationTitle}</h2>
      <p>{resume.education}</p>
    </article>
  );
}
