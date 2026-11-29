"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Clock, ExternalLink } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale } from "@/components/layout/LocaleProvider";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { ExperienceMediaCarousel } from "@/components/sections/ExperienceMediaCarousel";
import { Badge } from "@/components/ui/badge";
import {
  ImageLightbox,
  type LightboxImageItem,
} from "@/components/ui/ImageLightbox";
import { cn } from "@/lib/utils";
import type {
  CertificateCategory,
  CertificateItem,
  ExperiencePhoto,
  LocalizedText,
} from "@/types/portfolio";

interface CertificationsSectionProps {
  meta: {
    eyebrow: LocalizedText;
    titlePrefix: LocalizedText;
    titleHighlight: LocalizedText;
    subtitle: LocalizedText;
  };
  items: CertificateItem[];
}

type CertFilter = "all" | CertificateCategory;

const INITIAL_VISIBLE_COUNT = 4;

const CERT_FILTERS: { value: CertFilter; label: LocalizedText }[] = [
  { value: "all", label: { en: "All", id: "Semua" } },
  { value: "web", label: { en: "Web Development", id: "Pengembangan Web" } },
  { value: "data-ml", label: { en: "Data & AI", id: "Data & AI" } },
  {
    value: "competency",
    label: { en: "Management & Foundations", id: "Manajemen & Dasar" },
  },
];

function buildCertificateSlides(cert: CertificateItem): ExperiencePhoto[] {
  const slides: ExperiencePhoto[] = [
    {
      src: cert.imageSrc,
      alt: cert.imageAlt,
      caption: {
        en: "Certificate",
        id: "Sertifikat",
      },
    },
  ];

  if (cert.syllabusImageSrc && cert.syllabusImageAlt) {
    slides.push({
      src: cert.syllabusImageSrc,
      alt: cert.syllabusImageAlt,
      caption: {
        en: "Syllabus & Training Hours",
        id: "Materi & Jam Pelatihan",
      },
    });
  }

  return slides;
}

/**
 * Training Certificates section styled in the same clean 3-column editorial
 * showcase as Experience, with category filters and a compact show-all toggle.
 */
export function CertificationsSection({
  meta,
  items,
}: CertificationsSectionProps) {
  const { locale } = useLocale();
  const [filter, setFilter] = useState<CertFilter>("all");
  const [showAll, setShowAll] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxImageItem[];
    index: number;
  } | null>(null);

  const availableCategories = new Set(items.map((item) => item.category));
  const filteredItems =
    filter === "all"
      ? items
      : items.filter((item) => item.category === filter);

  const visibleItems = showAll
    ? filteredItems
    : filteredItems.slice(0, INITIAL_VISIBLE_COUNT);
  const hasMore = filteredItems.length > INITIAL_VISIBLE_COUNT;

  const handleFilterChange = (nextFilter: CertFilter) => {
    setFilter(nextFilter);
    setShowAll(false);
  };

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div
            id="certifications-heading"
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <SectionHeading
              eyebrow={meta.eyebrow[locale]}
              titlePrefix={meta.titlePrefix[locale]}
              titleHighlight={meta.titleHighlight[locale]}
              subtitle={meta.subtitle[locale]}
            />

            {/* Category Filter Pills */}
            <div
              role="group"
              aria-label={
                locale === "en"
                  ? "Filter certificates by category"
                  : "Filter sertifikat berdasarkan kategori"
              }
              className="flex flex-wrap gap-2"
            >
              {CERT_FILTERS.filter(
                (opt) => opt.value === "all" || availableCategories.has(opt.value)
              ).map((option) => {
                const active = filter === option.value;
                const count =
                  option.value === "all"
                    ? items.length
                    : items.filter((c) => c.category === option.value).length;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleFilterChange(option.value)}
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
                        layoutId="cert-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-0 rounded-full bg-primary shadow-xs"
                      />
                    )}
                    <span className="relative z-10">
                      {option.label[locale]} ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        <div className="mt-10 divide-y divide-border border-t border-border">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleItems.map((cert, idx) => {
              const slides = buildCertificateSlides(cert);
              const rowNumber = String(idx + 1).padStart(2, "0");

              const openFullscreenAt = (slideIndex: number) => {
                setLightboxState({
                  items: slides.map((slide) => ({
                    src: slide.src,
                    alt: slide.alt[locale],
                    caption: `${cert.title[locale]} — ${slide.caption?.[locale] ?? cert.issuer
                      }`,
                  })),
                  index: slideIndex,
                });
              };

              return (
                <motion.div
                  key={cert.id}
                  layout="position"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{
                    duration: 0.25,
                    delay: Math.min(idx * 0.035, 0.16),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <article className="grid grid-cols-1 items-start gap-7 py-10 lg:grid-cols-12 lg:gap-8 lg:py-12">
                    {/* Left Column (3 cols): Index, Category/Hours, Date, Issuer & No */}
                    <div className="lg:col-span-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-2xl font-bold tracking-tight text-primary">
                          {rowNumber}
                        </span>
                        <Badge variant="dusty" size="sm">
                          {cert.categoryLabel[locale]}
                        </Badge>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                        <span>{cert.issuedDate[locale]}</span>
                        {cert.trainingHours && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-surface-muted px-2.5 py-0.5 font-semibold text-primary">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {cert.trainingHours[locale]}
                          </span>
                        )}
                      </div>

                      <div className="mt-4 border-l-2 border-accent-text pl-3">
                        <p className="text-sm font-semibold leading-snug text-foreground">
                          {cert.issuer}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {cert.program}
                        </p>
                        {cert.certificateNumber && (
                          <p className="mt-1 font-mono text-[11px] text-muted-foreground break-all">
                            {cert.certificateNumber}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Middle Column (5 cols): Title & Modules Covered */}
                    <div className="lg:col-span-5">
                      <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-[1.65rem]">
                        {cert.title[locale]}
                      </h3>

                      {cert.topics && cert.topics[locale].length > 0 && (
                        <div className="mt-4">
                          <p className="font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                            {locale === "en"
                              ? "Key Topics Covered"
                              : "Materi Pelatihan"}
                          </p>
                          <ul className="mt-2.5 flex flex-wrap gap-2">
                            {cert.topics[locale].map((topic) => (
                              <li key={topic}>
                                <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-foreground">
                                  {topic}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {cert.credentialUrl && (
                        <div className="mt-5">
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-primary bg-surface px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                          >
                            <span>
                              {locale === "en"
                                ? "Verify Credential"
                                : "Verifikasi Kredensial"}
                            </span>
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Right Column (4 cols): Auto-Sliding Certificate & Syllabus Carousel */}
                    <div className="lg:col-span-4">
                      <ExperienceMediaCarousel
                        photos={slides}
                        locale={locale}
                        imageFit="contain"
                        onOpenFullscreen={openFullscreenAt}
                      />
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Compact Show All / Show Fewer Toggle */}
        {hasMore && (
          <div className="mt-8 flex justify-center border-t border-border pt-8">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-primary bg-surface px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer"
            >
              <span>
                {showAll
                  ? locale === "en"
                    ? "Show Fewer Certificates"
                    : "Tampilkan Lebih Sedikit"
                  : locale === "en"
                    ? `Show All ${filteredItems.length} Certificates`
                    : `Lihat Semua ${filteredItems.length} Sertifikat`}
              </span>
              {showAll ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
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
