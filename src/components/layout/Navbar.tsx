"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale } from "@/components/layout/LocaleProvider";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { cn } from "@/lib/utils";
import type { Locale, LocalizedText, NavItem } from "@/types/portfolio";

interface NavbarProps {
  brandName: string;
  monogram: string;
  logoSrc?: string;
  items: NavItem[];
  ctaLabel: LocalizedText;
  initialActiveId?: string;
}

function LanguageToggle({
  locale,
  onSelect,
  layoutId,
  className,
}: {
  locale: Locale;
  onSelect: (next: Locale) => void;
  layoutId: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn(
        "inline-flex items-center rounded-full bg-primary-foreground/12 p-0.5 text-xs font-semibold",
        className
      )}
    >
      {(["en", "id"] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => onSelect(code)}
            aria-pressed={active}
            className={cn(
              "relative rounded-full px-2.5 py-1 uppercase transition-colors cursor-pointer",
              active
                ? "text-accent-foreground"
                : "text-primary-foreground/80 hover:text-primary-foreground"
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 rounded-full bg-accent"
              />
            )}
            <span className="relative z-10">{code}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Floating pill navigation bar with scroll spy, sliding Motion indicators,
 * and bilingual EN/ID switcher.
 */
export function Navbar({
  brandName,
  monogram,
  logoSrc,
  items,
  ctaLabel,
  initialActiveId = "home",
}: NavbarProps) {
  const { locale, setLocale } = useLocale();
  const [activeId, setActiveId] = useState<string>(initialActiveId);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, [items]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <>
      <ScrollProgressBar />
      <header className="sticky top-4 z-50 w-full px-4 sm:px-6 lg:px-8 print:hidden">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label={locale === "en" ? "Primary navigation" : "Navigasi utama"}
          className="flex items-center justify-between rounded-full bg-primary px-3 py-2 text-primary-foreground shadow-md shadow-primary/10 sm:px-4 sm:py-2.5"
        >
          {/* Left: Brand Logo / Monogram + Brand */}
          <Link
            href="/#home"
            onClick={() => handleNavClick("home")}
            className="inline-flex items-center gap-2.5 rounded-full pr-2 focus-visible:outline-accent"
          >
            {logoSrc ? (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-background p-1 shadow-xs sm:h-10 sm:w-10">
                <Image
                  src={logoSrc}
                  alt={`${brandName} logo`}
                  width={40}
                  height={40}
                  priority
                  className="h-full w-full object-contain"
                />
              </span>
            ) : (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-base font-bold text-accent-foreground">
                {monogram}
              </span>
            )}
            <span className="text-base font-semibold tracking-tight text-primary-foreground sm:text-lg">
              {brandName}
              <span className="text-accent">.</span>
            </span>
          </Link>

          {/* Center: Desktop Nav Links */}
          <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    className={cn(
                      "relative py-1 text-sm font-medium transition-colors",
                      isActive
                        ? "text-accent"
                        : "text-primary-foreground/85 hover:text-accent"
                    )}
                  >
                    {item.label[locale]}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-accent"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right: Bilingual Switcher + Contact CTA + Mobile Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageToggle
              locale={locale}
              onSelect={setLocale}
              layoutId="desktop-locale-pill"
              className="hidden sm:inline-flex"
            />

            <Link
              href="/#contact"
              onClick={() => handleNavClick("contact")}
              className="hidden rounded-full bg-background px-5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-surface-muted sm:inline-flex"
            >
              {ctaLabel[locale]}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={
                mobileOpen
                  ? locale === "en"
                    ? "Close navigation menu"
                    : "Tutup menu navigasi"
                  : locale === "en"
                    ? "Open navigation menu"
                    : "Buka menu navigasi"
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/12 text-primary-foreground transition-colors hover:bg-primary-foreground/20 lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Dropdown Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation-menu"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2.5 origin-top rounded-3xl border border-primary-foreground/15 bg-primary p-5 text-primary-foreground shadow-lg lg:hidden"
            >
              <ul className="flex flex-col gap-1">
                {items.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        onClick={() => handleNavClick(item.id)}
                        className={cn(
                          "flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-primary-foreground/12 text-accent"
                            : "text-primary-foreground/90 hover:bg-primary-foreground/8"
                        )}
                      >
                        <span>{item.label[locale]}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-primary-foreground/15 pt-4">
                <LanguageToggle
                  locale={locale}
                  onSelect={setLocale}
                  layoutId="mobile-locale-pill"
                />
                <Link
                  href="/#contact"
                  onClick={() => handleNavClick("contact")}
                  className="inline-flex items-center justify-center rounded-full bg-background px-5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-surface-muted"
                >
                  {ctaLabel[locale]}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
    </>
  );
}
