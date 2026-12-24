// Shared utility groups. Keep full class names here so Tailwind can detect them.
export const pageWidth = "mx-auto w-[calc(100%-2*var(--spacing-gutter))]";
export const readingWidth = pageWidth + " max-w-[660px]";
export const columns =
  "grid gap-[38px] phone:grid-cols-2 phone:gap-x-7 phone:gap-y-12";
export const row = "flex items-center justify-between gap-3";
export const display =
  "font-display font-bold uppercase tracking-normal text-ink";
export const title =
  display + " text-center text-[clamp(48px,5vw,80px)] leading-[1.15]";
export const subheading =
  display + " text-[clamp(35px,3.6vw,52px)] leading-[1.15]";
export const detail = "text-[15px] font-normal tracking-[-0.02em] text-muted";
export const cardTitle =
  "mt-4 mb-1 flex items-center gap-2.5 text-[21px] font-[550] tracking-[-0.04em]";
export const textLink =
  "inline-flex w-fit items-center justify-center gap-[7px] transition-colors hover:text-accent";

export const softButton =
  "inline-flex w-fit items-center justify-center gap-[7px] rounded-full bg-soft px-3.5 py-2 text-sm font-medium leading-[1.45] text-body transition duration-200 ease-out-quart hover:bg-line hover:text-ink motion-safe:hover:-translate-y-0.5 lg:px-[18px] lg:text-base";
export const iconButton =
  "inline-flex shrink-0 items-center justify-center rounded-full transition duration-200 ease-out-quart hover:bg-line hover:text-[#111] motion-safe:hover:-translate-y-0.5";
