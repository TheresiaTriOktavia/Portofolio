"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { useLocale } from "@/components/layout/LocaleProvider";
import type { NavItem, ProfileData } from "@/types/portfolio";

interface FooterProps {
  profile: ProfileData;
  navItems: NavItem[];
}

/**
 * Minimal editorial footer anchored in Putih Tulang and Deep Maroon tokens.
 */
export function Footer({ profile, navItems }: FooterProps) {
  const { locale } = useLocale();
  const currentYear = 2026;

  return (
    <footer className="border-t border-border bg-surface-muted/60">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          {/* Brand & Role */}
          <div className="flex items-center gap-3">
            {profile.logoSrc ? (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-surface p-1 shadow-xs">
                <Image
                  src={profile.logoSrc}
                  alt={`${profile.name} logo`}
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </span>
            ) : (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground">
                {profile.monogram}
              </span>
            )}
            <div>
              <p className="text-base font-bold tracking-tight text-foreground">
                {profile.name}
                <span className="text-accent-text">.</span>
              </p>
              <p className="text-xs text-muted-foreground">
                {profile.headlineRole[locale]} ·{" "}
                {profile.headlineSuffix?.[locale]}
              </p>
            </div>
          </div>

          {/* Quick Anchor Navigation */}
          <nav
            aria-label={locale === "en" ? "Footer navigation" : "Navigasi footer"}
          >
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-muted-foreground">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-primary"
                  >
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Back to top */}
          <Link
            href="/#home"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <span>{locale === "en" ? "Back to Top" : "Kembali ke Atas"}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-border/80 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {currentYear} {profile.name}.{" "}
            {locale === "en"
              ? "Built with Next.js, TypeScript & Tailwind CSS."
              : "Dibangun dengan Next.js, TypeScript & Tailwind CSS."}
          </p>
          <p className="font-mono text-[11px]">
            {locale === "en"
              ? "Personal Portfolio · Computer Science"
              : "Portofolio Pribadi · Ilmu Komputer"}
          </p>
        </div>
      </div>
    </footer>
  );
}
