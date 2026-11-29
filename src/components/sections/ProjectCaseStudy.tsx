"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  ExternalLink,
  FileSearch,
  Layers,
  Sparkles,
} from "lucide-react";
import { useLocale } from "@/components/layout/LocaleProvider";
import { FadeIn } from "@/components/motion/FadeIn";
import { ExperienceMediaCarousel } from "@/components/sections/ExperienceMediaCarousel";
import { Badge } from "@/components/ui/badge";
import {
  ImageLightbox,
  type LightboxImageItem,
} from "@/components/ui/ImageLightbox";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCaseStudyProps {
  project: ProjectItem;
  projectIndex: number;
  prevProject: ProjectItem | null;
  nextProject: ProjectItem | null;
}

const PROJECT_ICONS: Record<string, typeof Layers> = {
  "document-source-code-similarity": FileSearch,
  "teacher-learning-administration": ClipboardCheck,
  "litrack-ipal-monitoring": Activity,
};

/**
 * Full Case Study detail view for `/projects/[slug]`.
 * Presents overview, layered architecture, features, visual documentation, and evaluation.
 */
export function ProjectCaseStudy({
  project,
  projectIndex,
  prevProject,
  nextProject,
}: ProjectCaseStudyProps) {
  const { locale } = useLocale();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const Icon = PROJECT_ICONS[project.slug] ?? Layers;
  const num = String(projectIndex + 1).padStart(2, "0");
  const architecture = project.architecture ?? [];
  const evaluation = project.evaluation?.[locale] ?? [];
  const media = project.media ?? [];
  const links = project.links ?? [];

  const lightboxItems: LightboxImageItem[] = media.map((item) => ({
    src: item.src,
    alt: item.alt[locale],
    caption: item.caption?.[locale],
  }));

  return (
    <article className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <FadeIn yOffset={8}>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {locale === "en" ? "Back to Projects" : "Kembali ke Proyek"}
            </span>
          </Link>
        </FadeIn>

        {/* Case Study Header Card */}
        <FadeIn delay={0.04}>
          <header className="relative mt-6 overflow-hidden rounded-[2rem] bg-primary p-7 text-primary-foreground shadow-lg sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-accent/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-accent/10"
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-bold tracking-wider text-accent uppercase">
                  {locale === "en" ? `Case Study ${num}` : `Studi Kasus ${num}`}
                </span>
                <Badge variant="dusty" size="sm">
                  {project.category[locale]}
                </Badge>
                <span className="rounded-full border border-primary-foreground/20 bg-primary-foreground/8 px-3 py-1 text-xs font-medium text-primary-foreground/90">
                  {project.context[locale]}
                </span>
              </div>

              <h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-[1.15] tracking-tight text-primary-foreground sm:text-4xl lg:text-[2.75rem]">
                {project.title[locale]}
              </h1>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                {project.overview[locale]}
              </p>

              {(project.role || links.length > 0) && (
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-primary-foreground/15 pt-5">
                  {project.role && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold text-accent">
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {locale === "en" ? "Role: " : "Peran: "}
                        {project.role[locale]}
                      </span>
                    </span>
                  )}

                  {links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-background px-4 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-surface-muted"
                    >
                      <span>{link.label[locale]}</span>
                      <ExternalLink
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </header>
        </FadeIn>

        {/* Main 2-Column Case Study Grid */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Main Content (8 cols) */}
          <div className="space-y-8 lg:col-span-8">
            {/* System Architecture */}
            {architecture.length > 0 && (
              <FadeIn delay={0.08}>
                <section
                  aria-labelledby="architecture-heading"
                  className="rounded-[1.75rem] border border-border bg-surface p-6 shadow-xs sm:p-8"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h2
                      id="architecture-heading"
                      className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
                    >
                      {locale === "en"
                        ? "System Architecture"
                        : "Arsitektur Sistem"}
                    </h2>
                  </div>

                  <div className="mt-6 space-y-3">
                    {architecture.map((item, idx) => (
                      <div key={item.layer.en}>
                        <div className="rounded-2xl border border-border bg-background p-4 sm:p-5">
                          <h3 className="font-mono text-xs font-bold tracking-wide text-primary uppercase sm:text-sm">
                            {item.layer[locale]}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                            {item.description[locale]}
                          </p>
                        </div>
                        {idx < architecture.length - 1 && (
                          <div
                            aria-hidden="true"
                            className="flex justify-center py-1 text-accent-text/70"
                          >
                            <ArrowDown className="h-4 w-4" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              </FadeIn>
            )}

            {/* Key Implemented Features */}
            <FadeIn delay={0.1}>
              <section
                aria-labelledby="features-heading"
                className="rounded-[1.75rem] border border-border bg-surface p-6 shadow-xs sm:p-8"
              >
                <h2
                  id="features-heading"
                  className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
                >
                  {locale === "en"
                    ? "Key Features & Capabilities"
                    : "Fitur & Kemampuan Utama"}
                </h2>

                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.features[locale].map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 rounded-2xl border border-border/80 bg-background p-4 text-sm leading-relaxed text-foreground"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </FadeIn>

            {/* Visual Documentation */}
            <FadeIn delay={0.12}>
              <section
                aria-labelledby="documentation-heading"
                className="rounded-[1.75rem] border border-border bg-surface p-6 shadow-xs sm:p-8"
              >
                <h2
                  id="documentation-heading"
                  className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
                >
                  {locale === "en"
                    ? "Visual Documentation"
                    : "Dokumentasi Visual"}
                </h2>

                {media.length > 0 ? (
                  <div className="mt-5">
                    <ExperienceMediaCarousel
                      photos={media}
                      locale={locale}
                      imageFit="contain"
                      stageHeightClass="h-[240px] sm:h-[340px]"
                      sidePeekHeightClass="h-[170px] sm:h-[245px]"
                      activeSizes="(max-width: 768px) 90vw, 620px"
                      onOpenFullscreen={(idx) => setLightboxIndex(idx)}
                    />
                  </div>
                ) : (
                  <div className="mt-5 rounded-2xl border border-dashed border-accent-strong/70 bg-surface-muted/45 p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      {architecture.map((step, idx) => (
                        <div
                          key={step.layer.en}
                          className="flex items-center gap-2"
                        >
                          <span className="rounded-xl border border-border bg-surface px-3 py-1.5 font-mono text-xs font-semibold text-primary">
                            {step.layer[locale].replace(/^\d+\s*·\s*/, "")}
                          </span>
                          {idx < architecture.length - 1 && (
                            <ArrowRight
                              className="h-3.5 w-3.5 text-accent-text"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                      {locale === "en"
                        ? "UI screenshots and interface captures for this project can be added to public/images/projects/ and linked via the project media array."
                        : "Screenshot antarmuka untuk proyek ini dapat ditambahkan ke folder public/images/projects/ dan dihubungkan melalui array media proyek."}
                    </p>
                  </div>
                )}
              </section>
            </FadeIn>

            {/* Results & Evaluation */}
            {evaluation.length > 0 && (
              <FadeIn delay={0.14}>
                <section
                  aria-labelledby="evaluation-heading"
                  className="rounded-[1.75rem] border border-border bg-surface p-6 shadow-xs sm:p-8"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h2
                      id="evaluation-heading"
                      className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
                    >
                      {locale === "en"
                        ? "Results & Evaluation"
                        : "Hasil & Evaluasi"}
                    </h2>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {evaluation.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-accent-text"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </FadeIn>
            )}
          </div>

          {/* Right Sticky Sidebar (4 cols) */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
            <FadeIn delay={0.08}>
              <div className="rounded-[1.75rem] border border-border bg-surface p-6 shadow-xs">
                <h2 className="font-mono text-xs font-bold tracking-wider text-muted-foreground uppercase">
                  {locale === "en" ? "Technologies Used" : "Teknologi Digunakan"}
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <li key={tech}>
                      <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1.5 font-mono text-xs font-medium text-foreground">
                        {tech}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-border pt-5">
                  <h3 className="font-mono text-xs font-bold tracking-wider text-muted-foreground uppercase">
                    {locale === "en" ? "Project Context" : "Konteks Proyek"}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {project.context[locale]}
                  </p>
                  {project.role && (
                    <p className="mt-1 text-xs text-accent-text font-medium">
                      {project.role[locale]}
                    </p>
                  )}
                </div>

                <div className="mt-6 border-t border-border pt-5">
                  <Link
                    href="/#contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                  >
                    <span>
                      {locale === "en"
                        ? "Discuss This Project"
                        : "Diskusikan Proyek Ini"}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </FadeIn>
          </aside>
        </div>

        {/* Previous / Next Case Study Navigation */}
        <nav
          aria-label={
            locale === "en" ? "Project navigation" : "Navigasi antar proyek"
          }
          className={cn(
            "mt-12 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2"
          )}
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex items-center gap-3 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary"
            >
              <ArrowLeft
                className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold text-muted-foreground uppercase">
                  {locale === "en" ? "Previous Project" : "Proyek Sebelumnya"}
                </p>
                <p className="mt-1 truncate text-sm font-bold text-foreground group-hover:text-primary">
                  {prevProject.title[locale]}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-5 text-right transition-colors hover:border-primary"
            >
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[11px] font-semibold text-muted-foreground uppercase">
                  {locale === "en" ? "Next Project" : "Proyek Berikutnya"}
                </p>
                <p className="mt-1 truncate text-sm font-bold text-foreground group-hover:text-primary">
                  {nextProject.title[locale]}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          )}
        </nav>
      </div>

      <ImageLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </article>
  );
}
