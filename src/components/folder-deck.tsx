"use client";

import { useEffect, useRef, useState } from "react";

type FolderDeckProps = {
  title: string;
  category: string;
  description?: string;
  cover: string;
  coverWidth: number;
  coverHeight: number;
  repoUrl: string;
  liveUrl?: string;
  index: number;
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function FolderDeck({
  title,
  category,
  description,
  cover,
  coverWidth,
  coverHeight,
  repoUrl,
  liveUrl,
  index,
}: FolderDeckProps) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const body = bodyRef.current;
    const cards = cardsRef.current;
    if (!body || !cards) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      body.style.opacity = open ? "1" : "0";
      body.style.transform = "none";
      cards.style.height = open ? `${cards.scrollHeight}px` : "0px";
      return;
    }

    if (open) {
      cards.style.height = "auto";
      const h = cards.scrollHeight;
      cards.style.height = "0px";
      cards.animate(
        [
          { height: "0px", offset: 0 },
          { height: `${h}px`, offset: 1 },
        ],
        { duration: 420, easing: EASE, fill: "forwards" },
      ).onfinish = () => {
        cards.style.height = "auto";
      };

      const items = cards.querySelectorAll<HTMLElement>("[data-fan]");
      items.forEach((el, i) => {
        const n = items.length;
        const mid = (n - 1) / 2;
        const offset = i - mid;
        const rot = offset * 7;
        const lift = Math.abs(offset) * 10;

        el.animate(
          [
            { transform: "translateY(18px) rotate(0deg) scale(0.92)", opacity: 0 },
            {
              transform: `translateY(-${lift}px) rotate(${rot}deg) scale(1)`,
              opacity: 1,
            },
          ],
          {
            duration: 520,
            delay: 60 + i * 55,
            easing: EASE,
            fill: "both",
          },
        );
      });

      body.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 380, delay: 120, easing: EASE, fill: "both" },
      );
    } else {
      cards.style.height = "0px";
      body.style.opacity = "0";
    }
  }, [open]);

  return (
    <div
      className={`group/folder relative transition-colors duration-300 open:border-lunar/60 ${
        open ? "border-lunar/60" : "border-graphite"
      } border bg-graphite/20`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={`folder-${index}`}
        className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left"
      >
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="font-display text-lg leading-snug">{title}</span>
          <span className="text-xs text-ash">{category}</span>
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-ash transition-transform duration-300 motion-reduce:transition-none ${
            open ? "rotate-180" : ""
          }`}
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        id={`folder-${index}`}
        ref={cardsRef}
        className="relative overflow-hidden"
        style={{ height: open ? "auto" : 0 }}
      >
        <div className="px-4 pb-4">
          {/* isi folder: kartu-kartu yang memekar */}
          <div className="relative mb-4 flex items-end justify-center pt-2">
            <figure
              data-fan
              className="relative z-20 w-full will-change-transform"
              style={{ transform: "translateY(0px) rotate(0deg)" }}
            >
              <img
                src={cover}
                alt={`${title} — ${category}`}
                width={coverWidth}
                height={coverHeight}
                loading="lazy"
                decoding="async"
                className="h-auto w-full border border-graphite object-cover"
              />
            </figure>
            <span
              data-fan
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-4 z-10 h-full w-[calc(100%-2rem)] border border-graphite/60 bg-graphite/40"
            />
            <span
              data-fan
              aria-hidden="true"
              className="pointer-events-none absolute left-8 top-8 z-0 h-full w-[calc(100%-4rem)] border border-graphite/30 bg-graphite/20"
            />
          </div>

          <div ref={bodyRef} style={{ opacity: 0 }}>
            {description ? (
              <p className="mb-3 text-sm leading-relaxed text-paper/80">
                {description}
              </p>
            ) : null}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-6 items-center text-lunar underline-offset-4 transition-opacity hover:opacity-80 hover:underline motion-reduce:transition-none"
              >
                Repository
              </a>
              {liveUrl ? (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-6 items-center text-lunar underline-offset-4 transition-opacity hover:opacity-80 hover:underline motion-reduce:transition-none"
                >
                  Live
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
