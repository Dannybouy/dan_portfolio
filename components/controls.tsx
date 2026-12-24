"use client";

import { useEffect, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { Button } from "./ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "./ui/tooltip";
import { email, nav, gallery } from "@/lib/portfolio";

export function CopyEmail() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 2500);
    return () => clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus(nav.copied);
    } catch {
      setStatus(nav.copyFailed);
    }
  }
  return (
    <>
      <button
        className="grid h-full w-9 shrink-0 place-items-center rounded-full pr-1 text-muted hover:text-ink [&_svg]:size-4 [&_svg]:stroke-[1.6]"
        aria-label={nav.copy}
        onClick={copy}
      >
        {status === nav.copied ? <Check /> : <Copy />}
      </button>
      <span
        className="absolute top-full left-0 mt-1 w-full text-center text-sm font-normal"
        role="status"
      >
        {status}
      </span>
    </>
  );
}

export function CloseButton({
  onClose,
  label = gallery.close,
}: {
  onClose: () => void;
  label?: string;
}) {
  return (
    <TooltipProvider delayDuration={220}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="secondary"
            size="icon"
            className="pointer-events-auto relative before:absolute before:-inset-1"
            aria-keyshortcuts="Backspace Delete Escape"
            aria-label={label}
            onClick={onClose}
          >
            <X className="size-5 stroke-[1.5]" />
          </Button>
        </TooltipTrigger>
        <TooltipContent
          side="bottom"
          align="start"
          className="pointer-events-auto"
        >
          {gallery.shortcut}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export function useWorkKeys(
  close: () => void,
  move?: (direction: number) => void,
) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.defaultPrevented ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.isComposing ||
        (!move && document.querySelector("dialog[open]")) ||
        (e.target instanceof HTMLElement &&
          e.target.closest(
            "input,textarea,select,[contenteditable],video[controls]",
          ))
      )
        return;
      if (["Backspace", "Delete", "Escape"].includes(e.key)) {
        e.preventDefault();
        if (!e.repeat) close();
      } else if (move && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        e.preventDefault();
        if (!e.repeat) move(e.key === "ArrowRight" ? 1 : -1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, move]);
}
