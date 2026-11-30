"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play, Sparkles, UserRound } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useLocale } from "@/components/layout/LocaleProvider";
import { DownloadCvButton } from "@/components/ui/DownloadCvButton";
import type { ProfileData } from "@/types/portfolio";

interface HeroSectionProps {
  profile: ProfileData;
}

function CircularStampBadge({ label }: { label: string }) {
  return (
    <div
      className="relative flex h-22 w-22 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-md sm:h-26 sm:w-26"
      aria-label={label}
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="h-full w-full p-1"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      >
        <defs>
          <path
            id="hero-stamp-circle"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text className="fill-primary-foreground text-[10.5px] font-semibold tracking-[0.2em] uppercase">
          <textPath href="#hero-stamp-circle" startOffset="0%">
            {label}
          </textPath>
        </text>
      </motion.svg>

      <span
        aria-hidden="true"
        className="absolute flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-xs"
      >
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </div>
  );
}

function PointerTriangle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M2 2 L14 7 L8 9 L6 14 Z" />
    </svg>
  );
}

function CapabilityMarquee({ items }: { items: string[] }) {
  return (
    <div className="relative z-20 mt-4 w-full overflow-hidden pt-3 sm:mt-6">
      {/* Subtle angled deep maroon ribbon layer behind the Dusty Rose band */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1.5 h-12 -rotate-1 bg-primary sm:h-14"
      />

      {/* Foreground Dusty Rose marquee strip */}
      <div className="relative z-10 border-y border-accent-strong/50 bg-accent py-3 text-accent-foreground sm:py-3.5">
        <div className="animate-marquee flex w-max items-center motion-safe:[animation-duration:48s]">
          {[0, 1, 2, 3].map((copyIndex) => (
            <div
              key={copyIndex}
              aria-hidden={copyIndex > 0}
              className="flex shrink-0 items-center"
            >
              {items.map((item) => (
                <div
                  key={`${copyIndex}-${item}`}
                  className="flex items-center gap-6 px-4 sm:gap-8 sm:px-6"
                >
                  <span className="whitespace-nowrap text-base font-semibold tracking-tight sm:text-lg">
                    {item}
                  </span>
                  <Sparkles
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Editorial Hero section modeled on the visual reference with Putih Tulang,
 * Deep Maroon, and Dusty Rose tokens plus EN/ID bilingual support.
 */
export function HeroSection({ profile }: HeroSectionProps) {
  const { locale } = useLocale();
  const prefersReducedMotion = useReducedMotion();
  const [roleOne, roleTwo] = profile.floatingRoles;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.07,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-6 sm:pt-8 lg:pt-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Staggered Intro, Display Headline, Summary & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="pb-2 lg:col-span-7 lg:pb-8"
          >
            {/* Vector Selection-Frame Eyebrow Badge */}
            <motion.div
              variants={itemVariants}
              className="relative inline-block border border-foreground/75 bg-surface/75 px-3.5 py-1 text-sm font-medium text-foreground"
            >
              <span>{profile.eyebrow[locale]}</span>
              <span
                aria-hidden="true"
                className="absolute -top-1 -left-1 h-2 w-2 border border-foreground bg-accent"
              />
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 h-2 w-2 border border-foreground bg-accent"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -left-1 h-2 w-2 border border-foreground bg-accent"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -right-1 h-2 w-2 border border-foreground bg-accent"
              />
            </motion.div>

            {/* Display Headline: Name clearly separated from Professional Title */}
            <motion.h1
              variants={itemVariants}
              className="mt-4 tracking-tight text-foreground"
            >
              <span className="block text-[1.9rem] font-extrabold leading-[1.18] sm:text-[2.35rem] lg:text-[2.6rem]">
                {profile.headlinePrefix[locale]}{" "}
                <span className="font-semibold italic text-accent-text underline decoration-accent decoration-[3px] underline-offset-[6px]">
                  {profile.name},
                </span>
              </span>
              <span className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-lg font-bold leading-snug text-foreground sm:text-xl lg:text-[1.45rem]">
                <span>{profile.headlineRole[locale]}</span>
                {profile.headlineSuffix && (
                  <>
                    <span
                      aria-hidden="true"
                      className="font-semibold text-accent-text"
                    >
                      |
                    </span>
                    <span className="font-semibold text-primary">
                      {profile.headlineSuffix[locale]}
                    </span>
                  </>
                )}
              </span>
            </motion.h1>

            {/* Concise Bio */}
            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
            >
              {profile.summary[locale]}
            </motion.p>

            {/* Dual CTAs + Download CV */}
            <motion.div
              variants={itemVariants}
              className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-3.5"
            >
              {/* Primary Compound Pill CTA */}
              <Link
                href="/#projects"
                className="group inline-flex items-center rounded-full bg-accent p-1 pr-1.5 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors group-hover:bg-primary-hover sm:px-6 sm:py-3">
                  {profile.primaryCtaLabel[locale]}
                </span>
                <span
                  aria-hidden="true"
                  className="ml-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-surface text-primary shadow-xs transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                </span>
              </Link>

              {/* Secondary Outlined Pill CTA */}
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center rounded-full border-[1.5px] border-primary bg-transparent px-6 py-3 text-sm font-semibold text-primary transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground sm:px-7"
              >
                {profile.secondaryCtaLabel[locale]}
              </Link>

              {/* Download CV CTA */}
              <DownloadCvButton
                locale={locale}
                cvUrl={profile.cvUrl}
                cvFileName={profile.cvFileName}
              />
            </motion.div>
          </motion.div>

          {/* Right Column: Organic Backdrop, Portrait, Circular Stamp & Floating Role Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex w-full max-w-[420px] items-end justify-center lg:col-span-5 lg:max-w-none"
          >
            <div className="relative flex h-[350px] w-full max-w-[420px] items-end justify-center sm:h-[395px]">
              {/* Organic Dusty Rose Shape + Decorative Curved Arc */}
              <svg
                viewBox="0 0 420 400"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <path
                  d="M72 288 C36 226 42 132 108 86 C174 40 278 48 336 106 C394 164 400 264 344 324 C292 380 120 368 72 288 Z"
                  className="fill-accent"
                />
                <path
                  d="M52 292 C24 236 28 168 62 122"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="stroke-primary/75"
                />
              </svg>

              {/* Portrait Image (cutout PNG centered over blob) or Fallback Placeholder */}
              {profile.photoSrc ? (
                <div className="relative z-10 h-[355px] w-[320px] translate-x-6 overflow-hidden sm:h-[400px] sm:w-[360px] sm:translate-x-8">
                  <Image
                    src={profile.photoSrc}
                    alt={profile.photoAlt[locale]}
                    fill
                    priority
                    sizes="(max-width: 768px) 320px, 360px"
                    className="object-contain object-bottom"
                  />
                </div>
              ) : (
                <div className="relative z-10 flex h-[310px] w-[245px] flex-col items-center justify-center rounded-t-[125px] border border-primary/20 border-b-0 bg-surface/85 px-6 text-center shadow-sm backdrop-blur-xs sm:h-[345px] sm:w-[265px]">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <UserRound className="h-10 w-10" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-foreground">
                    {profile.name}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                    public/images/profile.png
                  </p>
                </div>
              )}

              {/* Top-Right Rotating Stamp Badge */}
              <div className="absolute top-4 right-1 z-20 sm:top-6 sm:right-2">
                <CircularStampBadge label={profile.stampLabel[locale]} />
              </div>

              {/* Bottom-Left Floating Deep Maroon Role Pill */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                transition={{
                  duration: 4.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-6 left-0 z-20 sm:bottom-8 sm:-left-2"
              >
                <PointerTriangle className="mb-0.5 ml-auto h-4 w-4 -rotate-90 text-primary" />
                <div className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-md sm:px-5 sm:text-sm">
                  {roleOne[locale]}
                </div>
              </motion.div>

              {/* Mid-Right Floating Deep Maroon Role Pill */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
                transition={{
                  duration: 5.2,
                  delay: 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-0 bottom-20 z-20 sm:-right-2 sm:bottom-24"
              >
                <PointerTriangle className="mb-0.5 h-4 w-4 text-primary" />
                <div className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-md sm:px-5 sm:text-sm">
                  {roleTwo[locale]}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Angled Capability Marquee Ribbon */}
      <CapabilityMarquee items={profile.marqueeItems[locale]} />
    </section>
  );
}
