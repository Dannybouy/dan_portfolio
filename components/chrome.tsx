import Link from "next/link";
import { Github, Linkedin, Mail, FileText } from "lucide-react";
import {
  profile,
  nav,
  email,
  github,
  linkedin,
  footerCopy,
} from "@/lib/portfolio";
import { CopyEmail } from "./controls";
import { pageWidth, row, softButton, display } from "./styles";
import { Reveal, Signature } from "./intro";

function XLogo() {
  return (
    <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2">
      <path d="M3 3h5l13 18h-5ZM3 21l7.4-8.2M14 10l6.5-7" />
    </svg>
  );
}
function Profiles() {
  return (
    <div
      className={
        "flex items-center text-[#87878b] [&_svg]:size-[19px] [&_svg]:stroke-[1.8] [&_a]:flex [&_a]:items-center [&_a]:py-2.5 [&_a:hover]:text-accent [&_a+a]:before:mx-[9px] tablet:[&_a+a]:before:mx-[15px] [&_a+a]:before:h-3.5 [&_a+a]:before:w-px [&_a+a]:before:rotate-[20deg] [&_a+a]:before:bg-[#ddd] max-tablet:[&_a:first-child]:hidden max-tablet:[&_a:nth-child(2)]:before:hidden"
      }
    >
      <a href={profile.x} aria-label={nav.x} target="_blank" rel="noreferrer">
        <XLogo />
      </a>
      <a
        href={linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label={nav.linkedin}
      >
        <Linkedin />
      </a>
      <a href={github} target="_blank" rel="noreferrer" aria-label={nav.github}>
        <Github />
      </a>
      <a href={"mailto:" + email} aria-label={nav.email}>
        <Mail />
      </a>
      <Link href="/resume" aria-label={nav.resume}>
        <FileText />
      </Link>
    </div>
  );
}
export function Header() {
  return (
    <header
      className={[
        pageWidth,
        row,
        "relative h-19.5 max-w-370 phone:h-21 print:hidden",
      ].join(" ")}
    >
      <Reveal className="max-phone:ml-auto">
        <nav
          aria-label={nav.main}
          className="flex items-center gap-1.25 phone:gap-2"
        >
          <Link className={softButton} href="/works">
            {nav.works}
          </Link>
          <Link className={softButton} href="/about">
            {nav.about}
          </Link>
        </nav>
      </Reveal>
      <Link
        href="/"
        className="absolute left-0 z-5 w-19.25 text-accent phone:left-1/2 phone:w-22.5 phone:-translate-x-1/2"
        aria-label={nav.home}
      >
        <Signature />
      </Link>
      <Reveal className="max-phone:hidden">
        <Profiles />
      </Reveal>
    </header>
  );
}
export function Footer() {
  return (
    <footer
      id="contact"
      className="mx-auto w-[calc(100%-40px)] max-w-[1480px] pt-[clamp(144px,16vw,220px)] pb-7 text-center phone:w-[87.5%] print:hidden"
    >
      <Reveal>
        <h2
          className={
            display +
            " text-[clamp(42px,14vw,56px)] leading-[.86] phone:text-[clamp(56px,5vw,80px)]"
          }
        >
          {footerCopy.title}
        </h2>
        <p className="mx-auto mt-4 max-w-[370px] text-balance leading-6">
          {footerCopy.message}
        </p>
        <div className="mt-6 flex items-center justify-center gap-3 max-[360px]:gap-1.5">
          <div className="relative flex h-9 items-center rounded-full bg-soft pl-4 font-medium transition-colors hover:bg-line max-[400px]:pl-3 max-[400px]:text-sm max-[350px]:text-[13px]">
            <a
              className="flex h-full items-center rounded-full hover:text-ink"
              href={"mailto:" + email}
            >
              {email}
            </a>
            <CopyEmail />
          </div>
          <a
            className="relative grid size-7 shrink-0 place-items-center rounded-full bg-soft transition-colors before:absolute before:-inset-1.5 hover:bg-line [&_svg]:size-3.5 [&_svg]:stroke-[1.5]"
            href={profile.x}
            aria-label={nav.x}
            target="_blank"
            rel="noreferrer"
          >
            <XLogo />
          </a>
        </div>
        <div className={row + " mt-[90px] phone:mt-[116px]"}>
          <a
            href="#top"
            aria-label={nav.top}
            className="w-[60px] text-accent phone:w-[72px]"
          >
            <Signature compact />
          </a>
          <span className="text-[13px] text-muted phone:text-base">
            © {new Date().getFullYear()} {profile.name}
          </span>
        </div>
      </Reveal>
    </footer>
  );
}
