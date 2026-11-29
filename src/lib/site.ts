import { PROFILE_DATA } from "@/data/profile";

const DEFAULT_LOCAL_URL = "http://localhost:3000";

/**
 * Resolves the canonical base URL for metadata, OpenGraph, robots.txt, and sitemap.xml.
 * Reads `NEXT_PUBLIC_SITE_URL` first, then Vercel environment variables, falling back to localhost.
 */
export function getSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_URL;

  if (!configured) {
    return DEFAULT_LOCAL_URL;
  }

  const trimmed = configured.trim().replace(/\/+$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }

  return `https://${trimmed}`;
}

export function getMetadataBase(): URL {
  return new URL(getSiteUrl());
}

export const SITE_TITLE = `${PROFILE_DATA.name} | Personal Portfolio`;
export const SITE_DESCRIPTION = PROFILE_DATA.summary.en;
export const DEFAULT_OG_IMAGE = "/images/aboutme.png";
