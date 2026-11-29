"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale } from "@/components/layout/LocaleProvider";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { ExperienceMediaCarousel } from "@/components/sections/ExperienceMediaCarousel";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import {
  ImageLightbox,
  type LightboxImageItem,
} from "@/components/ui/ImageLightbox";
import { cn } from "@/lib/utils";
import type {
  ExperienceCategory,
  ExperienceItem,
  LocalizedText,
} from "@/types/portfolio";

interface ExperienceSectionProps {
  meta: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    subtitle: LocalizedText;
  };
  items: ExperienceItem[];
}

type FilterOption = "all" | ExperienceCategory;

const FILTER_OPTIONS: { value: FilterOption; label: LocalizedText }[] = [
  { value: "all", label: { en: "All", id: "Semua" } },
  {
    value: "professional",
    label: { en: "Professional", id: "Profesional" },
  },
  { value: "academic", label: { en: "Academic", id: "Akademik" } },
  {
    value: "organizational",
    label: { en: "Organizational", id: "Organisasi" },
  },
];

const CATEGORY_BADGE_VARIANT: Record<
  ExperienceCategory,
  NonNullable<BadgeProps["variant"]>
> = {
  professional: "primary",
  academic: "dusty",
  organizational: "outline",
};

/**
 * Editorial 3-column Experience showcase featuring metadata rail, role summary,
 * and an auto-sliding documentation/certificate carousel per entry.
 */
export function ExperienceSection({ meta, items }: ExperienceSectionProps) {
  const { locale } = useLocale();
  const [filter, setFilter] = useState<FilterOption>("all");
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxImageItem[];
    index: number;
  } | null>(null);

  const visibleItems =
    filter === "all"
      ? items
      : items.filter((item) => item.category === filter);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 border-y border-border/70 bg-surface-muted/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div
            id="experience-heading"
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <SectionHeading
              eyebrow={meta.eyebrow[locale]}
              titleHighlight={meta.title[locale]}
              subtitle={meta.subtitle[locale]}
            />

            {/* Category Filter Pills */}
            <div
              role="group"
              aria-label={
                locale === "en"
                  ? "Filter experience by category"
                  : "Filter pengalaman berdasarkan kategori"
              }
              className="flex flex-wrap gap-2"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = filter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFilter(option.value)}
                    aria-pressed={active}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                      active
                        ? "text-primary-foreground"
                        : "border border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="exp-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-0 rounded-full bg-primary shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{option.label[locale]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* 3-Column Editorial Experience Rows */}
        <div className="mt-10 divide-y divide-border border-t border-border">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleItems.map((item, idx) => {
              const photos = item.photos ?? [];
              const rowNumber = String(idx + 1).padStart(2, "0");

              const openFullscreenAt = (photoIndex: number) => {
                setLightboxState({
                  items: photos.map((photo) => ({
                    src: photo.src,
                    alt: photo.alt[locale],
                    caption: photo.caption?.[locale],
                  })),
                  index: photoIndex,
                });
              };

              return (
                <motion.div
                  key={item.id}
                  layout="position"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{
                    duration: 0.25,
                    delay: Math.min(idx * 0.04, 0.16),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <article className="grid grid-cols-1 items-start gap-7 py-10 lg:grid-cols-12 lg:gap-8 lg:py-12">
                  {/* Left Column (3 cols): Index + Period + Category + Organization */}
                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-2xl font-bold tracking-tight text-primary">
                        {rowNumber}
                      </span>
                      <Badge
                        variant={CATEGORY_BADGE_VARIANT[item.category]}
                        size="sm"
                      >
                        {item.categoryLabel[locale]}
                      </Badge>
                    </div>

                    <p className="mt-2.5 font-mono text-xs font-medium text-muted-foreground">
                      {item.period[locale]}
                    </p>

                    <div className="mt-4 border-l-2 border-accent-text pl-3">
                      <p className="text-sm font-semibold leading-snug text-foreground">
                        {item.organization[locale]}
                      </p>
                    </div>
                  </div>

                  {/* Middle Column (5 cols): Role + Description + Courses + Responsibilities */}
                  <div className="lg:col-span-5">
                    <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-[1.65rem]">
                      {item.role[locale]}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {item.description[locale]}
                    </p>

                    {/* Courses (when applicable) */}
                    {item.courses && item.courses[locale].length > 0 && (
                      <div className="mt-4">
                        <p className="font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                          {locale === "en" ? "Courses" : "Mata Kuliah"}
                        </p>
                        <ul className="mt-2 flex flex-wrap gap-1.5">
                          {item.courses[locale].map((course) => (
                            <li key={course}>
                              <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-foreground">
                                {course}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Key Responsibilities (when applicable) */}
                    {item.responsibilities &&
                      item.responsibilities[locale].length > 0 && (
                        <div className="mt-4">
                          <p className="font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                            {locale === "en"
                              ? "Key Responsibilities"
                              : "Tanggung Jawab Utama"}
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {item.responsibilities[locale].map((resp) => (
                              <li
                                key={resp}
                                className="flex items-start gap-2 text-sm leading-relaxed text-foreground"
                              >
                                <CheckCircle2
                                  className="mt-1 h-3.5 w-3.5 shrink-0 text-accent-text"
                                  aria-hidden="true"
                                />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                    {/* Related Project Cross-Link */}
                    {item.relatedProjectSlug && (
                      <div className="mt-5">
                        <Link
                          href={`/projects/${item.relatedProjectSlug}`}
                          className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-primary bg-surface px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                        >
                          <span>
                            {item.relatedProjectLabel?.[locale] ??
                              (locale === "en"
                                ? "View Related Project"
                                : "Lihat Proyek Terkait")}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Right Column (4 cols): Auto-Sliding Media Carousel */}
                  <div className="lg:col-span-4">
                    <ExperienceMediaCarousel
                      photos={photos}
                      locale={locale}
                      onOpenFullscreen={openFullscreenAt}
                    />
                  </div>
                </article>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <ImageLightbox
        items={lightboxState?.items ?? []}
        activeIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onChangeIndex={(nextIndex) =>
          setLightboxState((prev) =>
            prev ? { ...prev, index: nextIndex } : null
          )
        }
      />
    </section>
  );
}
