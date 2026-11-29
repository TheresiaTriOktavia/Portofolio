"use client";

import Link from "next/link";
import { FileDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/portfolio";

interface DownloadCvButtonProps {
  locale: Locale;
  cvUrl?: string;
  cvFileName?: string;
  className?: string;
}

/**
 * Shared Download CV trigger: downloads a static PDF when `cvUrl` is provided,
 * otherwise routes cleanly to the interactive Save-as-PDF `/cv` page.
 */
export function DownloadCvButton({
  locale,
  cvUrl,
  cvFileName = "CV-Theresia-Tri-Oktavia.pdf",
  className,
}: DownloadCvButtonProps) {
  const label = locale === "en" ? "Download CV" : "Unduh CV";
  const baseClassName = cn(
    "inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary",
    className
  );

  if (cvUrl) {
    return (
      <a href={cvUrl} download={cvFileName} className={baseClassName}>
        <FileDown className="h-4 w-4 text-primary" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <Link href="/cv" className={baseClassName}>
      <FileDown className="h-4 w-4 text-primary" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}
