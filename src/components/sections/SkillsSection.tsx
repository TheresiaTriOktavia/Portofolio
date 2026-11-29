"use client";

import { Cpu, Layout, Server, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useLocale } from "@/components/layout/LocaleProvider";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import type { SkillCategory } from "@/types/portfolio";

interface SkillsSectionProps {
  categories: SkillCategory[];
}

const CATEGORY_ICONS: Record<string, typeof Layout> = {
  "web-frontend": Layout,
  "backend-database": Server,
  "ml-data": Sparkles,
  "iot-tools": Cpu,
};

/**
 * Technical Skills section organized by engineering domain.
 */
export function SkillsSection({ categories }: SkillsSectionProps) {
  const { locale } = useLocale();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 border-y border-border/70 bg-surface-muted/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div id="skills-heading">
            <SectionHeading
              eyebrow={locale === "en" ? "Technical Stack" : "Keahlian Teknis"}
              titlePrefix={locale === "en" ? "Skills &" : "Keahlian &"}
              titleHighlight={
                locale === "en" ? "Technologies" : "Teknologi"
              }
              subtitle={
                locale === "en"
                  ? "Tools, frameworks, and methodologies applied across web development, databases, machine learning, and IoT systems."
                  : "Perangkat, framework, dan metodologi yang diterapkan pada pengembangan web, basis data, machine learning, dan sistem IoT."
              }
            />
          </div>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {categories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Layout;
            return (
              <FadeIn key={category.id} delay={index * 0.06}>
                <article className="flex h-full flex-col rounded-[1.5rem] border border-border bg-surface p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-accent-strong hover:shadow-md sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground transition-transform duration-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold tracking-tight text-foreground">
                        {category.title[locale]}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {category.description[locale]}
                      </p>
                    </div>
                  </div>

                  <motion.ul
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    variants={{
                      hidden: {},
                      visible: {
                        transition: {
                          staggerChildren: 0.035,
                          delayChildren: index * 0.05,
                        },
                      },
                    }}
                    className="mt-5 flex flex-wrap gap-2 pt-2"
                  >
                    {category.skills.map((skill) => (
                      <motion.li
                        key={skill}
                        variants={{
                          hidden: { opacity: 0, y: 6 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: { duration: 0.25 },
                          },
                        }}
                      >
                        <span className="inline-flex items-center rounded-full border border-border bg-background px-3.5 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent/25">
                          {skill}
                        </span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
