"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useLocale } from "@/components/layout/LocaleProvider";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { DownloadCvButton } from "@/components/ui/DownloadCvButton";
import type { ProfileData } from "@/types/portfolio";

interface AboutSectionProps {
  profile: ProfileData;
}

function AboutPhotoShowcase({ profile }: { profile: ProfileData }) {
  const { locale } = useLocale();
  const photoSrc = profile.aboutPhotoSrc ?? profile.photoSrc;
  const photoAlt =
    profile.aboutPhotoAlt?.[locale] ?? profile.photoAlt[locale];

  return (
    <div className="relative mx-auto flex h-[470px] w-full max-w-[440px] items-end justify-center sm:h-[560px]">
      {/* Compact Animated Rotating Dashed Orbit Behind Torso */}
      <motion.svg
        viewBox="0 0 340 340"
        animate={{ rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute bottom-6 h-[345px] w-[345px] sm:h-[415px] sm:w-[415px]"
        aria-hidden="true"
      >
        <circle
          cx="170"
          cy="170"
          r="154"
          fill="none"
          strokeWidth="1.5"
          strokeDasharray="8 10"
          className="stroke-primary/30"
        />
        <circle cx="170" cy="16" r="4.5" className="fill-primary" />
        <circle cx="170" cy="324" r="3.5" className="fill-accent-text" />
      </motion.svg>

      {/* Subtle Animated Offset Outline Behind Dusty Rose Arch */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 h-[335px] w-[285px] translate-x-2.5 rounded-t-[145px] rounded-b-[2rem] border-2 border-primary/25 sm:h-[405px] sm:w-[335px]"
      />

      {/* Sleek Dusty Rose Arch Smaller Than Portrait Height So Photo Stands Out */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 h-[335px] w-[285px] -translate-x-1 rounded-t-[145px] rounded-b-[2rem] bg-gradient-to-b from-accent via-accent/90 to-accent-strong/60 shadow-sm sm:h-[405px] sm:w-[335px]"
      />

      {/* Subtle Decorative Sparkles */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute top-8 left-4 z-10 text-primary sm:top-10 sm:left-6"
      >
        <Sparkles className="h-4 w-4" />
      </motion.div>

      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.65, 1, 0.65] }}
        transition={{
          duration: 4,
          delay: 0.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-4 z-10 text-accent-text sm:top-20 sm:right-6"
      >
        <Sparkles className="h-4 w-4" />
      </motion.div>

      {/* Large Portrait Cutout Aligned With Section Top */}
      {photoSrc && (
        <div className="relative z-10 h-[470px] w-[370px] overflow-hidden rounded-b-[2rem] sm:h-[560px] sm:w-[430px]">
          <div className="absolute bottom-0 left-1/2 h-[860px] w-[572px] -translate-x-1/2 sm:h-[1025px] sm:w-[682px]">
            <Image
              src={photoSrc}
              alt={photoAlt}
              width={1330}
              height={2000}
              sizes="(max-width: 768px) 572px, 682px"
              className="h-full w-full object-contain object-bottom"
            />
          </div>
        </div>
      )}

      {/* Floating Degree Badge (Bottom-Left) */}
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-0 z-20 flex items-center gap-2 rounded-full border border-primary/15 bg-surface px-3.5 py-2 text-xs font-semibold text-foreground shadow-md sm:bottom-24 sm:-left-3"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span>
          {locale === "en" ? "B.Sc. Computer Science" : "S1 Ilmu Komputer"}
        </span>
      </motion.div>

      {/* Floating Location Badge (Bottom-Right) */}
      {profile.location && (
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{
            duration: 5,
            delay: 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-0 bottom-5 z-20 flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-md sm:-right-2 sm:bottom-6"
        >
          <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>{profile.location[locale]}</span>
        </motion.div>
      )}
    </div>
  );
}

/**
 * About Me section pairing an animated graduation portrait showcase with an editorial bio.
 */
export function AboutSection({ profile }: AboutSectionProps) {
  const { locale } = useLocale();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Portrait + Animated Design Backdrop */}
          <FadeIn className="lg:col-span-5">
            <AboutPhotoShowcase profile={profile} />
          </FadeIn>

          {/* Right Column: Narrative Bio */}
          <FadeIn delay={0.08} className="lg:col-span-7">
            <div id="about-heading">
              <SectionHeading
                eyebrow={locale === "en" ? "About Me" : "Tentang Saya"}
                titlePrefix={locale === "en" ? "Building" : "Membangun"}
                titleHighlight={
                  locale === "en" ? "Reliable Systems" : "Sistem Andal"
                }
                subtitle={profile.aboutHeading[locale]}
              />
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              {profile.aboutParagraphs[locale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover"
              >
                <span>
                  {locale === "en"
                    ? "Explore My Projects"
                    : "Lihat Proyek Saya"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#skills"
                className="inline-flex items-center rounded-full border-[1.5px] border-primary px-6 py-3 text-sm font-semibold text-primary transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/5"
              >
                {locale === "en"
                  ? "View Technical Skills"
                  : "Lihat Keahlian Teknis"}
              </Link>
              <DownloadCvButton
                locale={locale}
                cvUrl={profile.cvUrl}
                cvFileName={profile.cvFileName}
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
