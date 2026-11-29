"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export interface LightboxImageItem {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  items: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

/**
 * Accessible modal image viewer with keyboard navigation for Experience photos and Certificates.
 */
export function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const total = items.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && total > 1) {
        onChangeIndex((activeIndex - 1 + total) % total);
      } else if (event.key === "ArrowRight" && total > 1) {
        onChangeIndex((activeIndex + 1) % total);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, total, onClose, onChangeIndex]);

  const current = isOpen && activeIndex !== null ? items[activeIndex] : null;
  const hasMultiple = total > 1;

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          key="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/85 p-4 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            key="lightbox-dialog"
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-[1.5rem] border border-primary-foreground/15 bg-surface shadow-2xl"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-border bg-primary px-5 py-3.5 text-primary-foreground">
              <p className="truncate text-sm font-semibold">
                {current.caption ?? current.alt}
              </p>
              <div className="ml-4 flex items-center gap-3">
                {hasMultiple && (
                  <span className="font-mono text-xs text-primary-foreground/80">
                    {activeIndex + 1} / {total}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/15 text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="relative flex h-[55vh] max-h-[620px] min-h-[280px] w-full items-center justify-center bg-background p-4 sm:h-[65vh]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.src}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-contain p-3"
                  />
                </motion.div>
              </AnimatePresence>

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + total) % total)
                    }
                    aria-label="Previous image"
                    className="absolute top-1/2 left-3 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-md transition-colors hover:bg-primary cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % total)}
                    aria-label="Next image"
                    className="absolute top-1/2 right-3 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-md transition-colors hover:bg-primary cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
