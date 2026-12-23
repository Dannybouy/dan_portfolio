"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type { BadgeContent } from "@/lib/portfolio";
import { ProjectLink } from "./project-viewer";

export function InlineBadge({ badge }: { badge: BadgeContent }) {
  const logo = useRef<HTMLSpanElement>(null);
  const visible = useInView(logo);
  const reduceMotion = useReducedMotion();
  const content = (
    <span className="inline-flex h-[26px] items-center gap-1.5 rounded-full bg-[#eceef0] px-2 align-[-3px] font-medium whitespace-nowrap text-ink transition-colors group-hover/badge:bg-line">
      <span
        ref={logo}
        className="relative size-[18px] shrink-0 overflow-hidden rounded-[6px]"
      >
        <Image
          src={badge.logo}
          width={18}
          height={18}
          alt=""
          unoptimized
          className="size-full object-contain"
        />
        {visible && !reduceMotion && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-135 from-transparent from-20% via-white/70 via-50% to-transparent to-80% motion-reduce:hidden"
            initial={{ x: "-110%", y: "-110%" }}
            animate={{ x: "110%", y: "110%" }}
            transition={{
              duration: 0.8,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 2,
            }}
          />
        )}
      </span>
      {badge.label}
    </span>
  );

  if (badge.slug) {
    return (
      <ProjectLink slug={badge.slug} className="group/badge rounded-full">
        {content}
      </ProjectLink>
    );
  }
  if (badge.href) {
    return (
      <a
        href={badge.href}
        className="group/badge rounded-full"
        target="_blank"
        rel="noreferrer"
      >
        {content}
      </a>
    );
  }
  return content;
}
