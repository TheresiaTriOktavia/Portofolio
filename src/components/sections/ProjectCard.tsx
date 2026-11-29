"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  ExternalLink,
  FileSearch,
  Layers,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ExperienceMediaCarousel } from "@/components/sections/ExperienceMediaCarousel";
import { Badge } from "@/components/ui/badge";
import type { Locale, ProjectItem } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  locale: Locale;
  index: number;
  onOpenMedia: (initialIndex: number) => void;
}

const PROJECT_ICONS: Record<string, typeof Layers> = {
  "document-source-code-similarity": FileSearch,
  "teacher-learning-administration": ClipboardCheck,
  "litrack-ipal-monitoring": Activity,
};

function ThesisArchitecturePreview({
  project,
  locale,
}: {
  project: ProjectItem;
  locale: Locale;
}) {
  const steps =
    locale === "en"
      ? [
          "Document & .py Input",
          "NLTK & Sastrawi Preprocessing",
          "TF-IDF, FastText & K-Means",
          "Cosine Similarity Scoring",
        ]
      : [
          "Input Dokumen & .py",
          "Pra-pemrosesan NLTK & Sastrawi",
          "TF-IDF, FastText & K-Means",
          "Skor Cosine Similarity",
        ];

  return (
    <div className="flex flex-col overflow-hidden rounded-[1.5rem] border border-border bg-surface p-4 shadow-xs transition-colors duration-200 hover:border-accent-strong">
      <div className="flex items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-accent-text"
          />
          <p className="font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
            {locale === "en" ? "NLP Pipeline Flow" : "Alur Pipeline NLP"}
          </p>
        </div>
        <span className="font-mono text-xs font-semibold text-primary">
          Flask · Python
        </span>
      </div>

      <div className="relative flex h-[195px] flex-col justify-between overflow-hidden rounded-2xl bg-primary p-4 text-primary-foreground sm:h-[210px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-accent/15"
        />

        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold text-accent uppercase">
            {project.category[locale]}
          </span>
          <FileSearch className="h-4 w-4 text-accent" aria-hidden="true" />
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-1.5">
          {steps.map((step, i) => (
            <div
              key={step}
              className="flex items-center gap-2.5 rounded-lg border border-primary-foreground/15 bg-primary-foreground/8 px-3 py-1.5"
            >
              <span className="font-mono text-[11px] font-bold text-accent">
                0{i + 1}
              </span>
              <span className="truncate font-mono text-[11px] font-medium text-primary-foreground">
                {step}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between pt-1">
        <span className="font-mono text-[11px] text-muted-foreground">
          {locale === "en" ? "4 Processing Stages" : "4 Tahap Pemrosesan"}
        </span>
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-primary uppercase transition-colors hover:bg-accent/30"
        >
          <span>
            {locale === "en" ? "Architecture" : "Arsitektur"}
          </span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

/**
 * Editorial 3-column project showcase row with expandable specs
 * and an auto-sliding visual preview carousel.
 */
export function ProjectCard({
  project,
  locale,
  index,
  onOpenMedia,
}: ProjectCardProps) {
  const [specsOpen, setSpecsOpen] = useState(false);
  const Icon = PROJECT_ICONS[project.slug] ?? Layers;
  const num = String(index + 1).padStart(2, "0");
  const media = project.media ?? [];
  const liveLink = project.links?.[0];

  return (
    <article
      id={project.slug}
      className="scroll-mt-28 grid grid-cols-1 items-start gap-7 py-10 lg:grid-cols-12 lg:gap-8 lg:py-12"
    >
      {/* Left Column (3 cols): Index + Case Study Badge + Context + Category */}
      <div className="lg:col-span-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-2xl font-bold tracking-tight text-primary">
            {num}
          </span>
          <Badge variant={index % 2 === 1 ? "dusty" : "primary"} size="sm">
            <Icon className="h-3 w-3" aria-hidden="true" />
            <span>{locale === "en" ? "Case Study" : "Studi Kasus"}</span>
          </Badge>
        </div>

        <div className="mt-4 border-l-2 border-accent-text pl-3">
          <p className="text-xs font-semibold tracking-wide text-accent-text uppercase">
            {project.category[locale]}
          </p>
          <p className="mt-1 text-sm font-semibold leading-snug text-foreground">
            {project.context[locale]}
          </p>
        </div>

        {project.role && (
          <p className="mt-3 font-mono text-xs text-muted-foreground">
            {project.role[locale]}
          </p>
        )}
      </div>

      {/* Middle Column (5 cols): Title, Overview, Tech Stack, Actions & Expandable Specs */}
      <div className="lg:col-span-5">
        <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-[1.65rem]">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-primary"
          >
            {project.title[locale]}
          </Link>
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {project.shortDescription[locale]}
        </p>

        {/* Tech Stack Chips */}
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <li key={tech}>
              <span className="inline-flex rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-foreground">
                {tech}
              </span>
            </li>
          ))}
        </ul>

        {/* Actions + Specs Toggle */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-2.5 font-mono text-xs font-semibold tracking-wide text-primary-foreground uppercase transition-colors hover:bg-primary-hover"
          >
            <span>
              {locale === "en"
                ? "View Details & Architecture"
                : "Detail & Arsitektur"}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {liveLink && (
            <a
              href={liveLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-primary bg-surface px-4 py-2 font-mono text-xs font-semibold tracking-wide text-primary uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <span>{locale === "en" ? "Live Site" : "Buka Web"}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={() => setSpecsOpen((prev) => !prev)}
            aria-expanded={specsOpen}
            className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase transition-colors hover:text-primary cursor-pointer"
          >
            <span>
              {specsOpen
                ? locale === "en"
                  ? "Less Specs"
                  : "Tutup Fitur"
                : locale === "en"
                  ? "Specs"
                  : "Fitur"}
            </span>
            {specsOpen ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Expandable Specs Drawer */}
        <AnimatePresence initial={false}>
          {specsOpen && (
            <motion.div
              key="specs-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-5 border-t border-border/80 pt-4">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  {locale === "en"
                    ? "Key Capabilities & Features"
                    : "Kapabilitas & Fitur Utama"}
                </p>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.features[locale].map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-relaxed text-foreground sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right Column (4 cols): Auto-Sliding Visual Preview Carousel */}
      <div className="lg:col-span-4">
        {media.length > 0 ? (
          <ExperienceMediaCarousel
            photos={media}
            locale={locale}
            imageFit="contain"
            onOpenFullscreen={onOpenMedia}
          />
        ) : (
          <ThesisArchitecturePreview project={project} locale={locale} />
        )}
      </div>
    </article>
  );
}
