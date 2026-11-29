"use client";

import { useState } from "react";
import { useLocale } from "@/components/layout/LocaleProvider";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { ProjectCard } from "@/components/sections/ProjectCard";
import {
  ImageLightbox,
  type LightboxImageItem,
} from "@/components/ui/ImageLightbox";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

/**
 * Editorial 3-column Projects showcase presenting confirmed engineering systems
 * with auto-sliding visual previews and expandable technical specs.
 */
export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { locale } = useLocale();
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxImageItem[];
    index: number;
  } | null>(null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div
            id="projects-heading"
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <SectionHeading
              eyebrow={locale === "en" ? "Selected Work" : "Portofolio Proyek"}
              titlePrefix={locale === "en" ? "Featured" : "Proyek"}
              titleHighlight={locale === "en" ? "Projects" : "Unggulan"}
              subtitle={
                locale === "en"
                  ? "Systems built across machine learning, full-stack web engineering, and IoT monitoring."
                  : "Berbagai sistem yang dibangun di bidang machine learning, pengembangan web full-stack, dan monitoring IoT."
              }
            />
            <span className="inline-flex w-fit items-center rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-xs font-semibold text-primary">
              {projects.length}{" "}
              {locale === "en" ? "Core Projects" : "Proyek Utama"}
            </span>
          </div>
        </FadeIn>

        <div className="mt-10 divide-y divide-border border-t border-border">
          {projects.map((project, index) => {
            const media = project.media ?? [];
            const openMediaAt = (slideIndex: number) => {
              if (media.length === 0) return;
              setLightboxState({
                items: media.map((item) => ({
                  src: item.src,
                  alt: item.alt[locale],
                  caption: `${project.title[locale]} — ${
                    item.caption?.[locale] ?? item.alt[locale]
                  }`,
                })),
                index: slideIndex,
              });
            };

            return (
              <FadeIn key={project.slug} delay={index * 0.06}>
                <ProjectCard
                  project={project}
                  locale={locale}
                  index={index}
                  onOpenMedia={openMediaAt}
                />
              </FadeIn>
            );
          })}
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
