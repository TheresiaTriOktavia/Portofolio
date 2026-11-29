"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ExperiencePhoto, Locale } from "@/types/portfolio";

interface ExperienceMediaCarouselProps {
  photos: ExperiencePhoto[];
  locale: Locale;
  onOpenFullscreen: (activeIndex: number) => void;
  imageFit?: "cover" | "contain";
  stageHeightClass?: string;
  sidePeekHeightClass?: string;
  activeSizes?: string;
}

const AUTO_SLIDE_INTERVAL_MS = 3800;

/**
 * Compact auto-sliding documentation/certificate viewer with side-peek depth
 * and fullscreen lightbox trigger, pausing on hover/focus and reduced-motion.
 */
export function ExperienceMediaCarousel({
  photos,
  locale,
  onOpenFullscreen,
  imageFit = "cover",
  stageHeightClass = "h-[195px] sm:h-[210px]",
  sidePeekHeightClass = "h-[130px] sm:h-[145px]",
  activeSizes = "(max-width: 768px) 80vw, 320px",
}: ExperienceMediaCarouselProps) {
  const [rawIndex, setRawIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const total = photos.length;
  const activeIndex = total > 0 ? rawIndex % total : 0;
  const hasMultiple = total > 1;

  useEffect(() => {
    if (!hasMultiple || isPaused || prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setRawIndex((prev) => (prev + 1) % total);
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [hasMultiple, isPaused, prefersReducedMotion, total]);

  if (total === 0) {
    return null;
  }

  const current = photos[activeIndex];
  const prevPhoto = photos[(activeIndex - 1 + total) % total];
  const nextPhoto = photos[(activeIndex + 1) % total];

  const handlePrev = () => setRawIndex((activeIndex - 1 + total) % total);
  const handleNext = () => setRawIndex((activeIndex + 1) % total);

  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  const imageFitClass =
    imageFit === "contain"
      ? "object-contain bg-surface p-1"
      : "object-cover object-top";

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="flex flex-col overflow-hidden rounded-[1.5rem] border border-border bg-surface p-4 shadow-xs transition-colors duration-200 hover:border-accent-strong"
    >
      {/* Top Bar: Active Label + Counter */}
      <div className="flex items-center justify-between gap-3 pb-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-accent-text"
          />
          <p className="truncate font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
            {current.caption?.[locale] ?? current.alt[locale]}
          </p>
        </div>
        <span className="shrink-0 font-mono text-xs font-semibold text-primary">
          {formattedIndex} / {formattedTotal}
        </span>
      </div>

      {/* Layered Carousel Stage */}
      <div
        className={cn(
          "relative flex w-full items-center justify-center overflow-hidden rounded-2xl bg-surface-muted/70 px-6 py-3",
          stageHeightClass
        )}
      >
        {/* Blurred Side-Peek Previews (when multiple photos exist) */}
        {hasMultiple && (
          <>
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute left-1.5 w-[52%] overflow-hidden rounded-xl border border-border/70 opacity-45 blur-[1.5px]",
                sidePeekHeightClass
              )}
            >
              <Image
                src={prevPhoto.src}
                alt=""
                fill
                sizes="220px"
                className={imageFitClass}
              />
            </div>
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute right-1.5 w-[52%] overflow-hidden rounded-xl border border-border/70 opacity-45 blur-[1.5px]",
                sidePeekHeightClass
              )}
            >
              <Image
                src={nextPhoto.src}
                alt=""
                fill
                sizes="220px"
                className={imageFitClass}
              />
            </div>
          </>
        )}

        {/* Active Foreground Slide */}
        <button
          type="button"
          onClick={() => onOpenFullscreen(activeIndex)}
          aria-label={
            locale === "en"
              ? `Open fullscreen preview: ${current.alt[locale]}`
              : `Buka pratinjau penuh: ${current.alt[locale]}`
          }
          className="group relative z-10 h-full w-[86%] overflow-hidden rounded-xl border border-primary/15 bg-surface shadow-md transition-transform duration-200 hover:scale-[1.015] cursor-pointer"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.src}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full"
            >
              <Image
                src={current.src}
                alt={current.alt[locale]}
                fill
                sizes={activeSizes}
                className={imageFitClass}
              />
            </motion.div>
          </AnimatePresence>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-primary/25 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/95 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-primary-foreground uppercase shadow-md">
              <Maximize2 className="h-3 w-3" />
              <span>{locale === "en" ? "Expand View" : "Perbesar"}</span>
            </span>
          </span>
        </button>
      </div>

      {/* Bottom Controls: Prev/Next + Dots + Fullscreen View */}
      <div className="mt-3 flex items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-1.5">
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label={
                  locale === "en" ? "Previous photo" : "Foto sebelumnya"
                }
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={locale === "en" ? "Next photo" : "Foto berikutnya"}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div
                className="ml-1.5 flex items-center gap-1"
                aria-hidden="true"
              >
                {photos.map((photo, idx) => (
                  <span
                    key={photo.src}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-200",
                      idx === activeIndex
                        ? "w-4 bg-primary"
                        : "w-1.5 bg-accent-strong/50"
                    )}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onOpenFullscreen(activeIndex)}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-primary uppercase transition-colors hover:bg-accent/30 cursor-pointer"
        >
          <span>
            {locale === "en" ? "Fullscreen View" : "Layar Penuh"}
          </span>
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
