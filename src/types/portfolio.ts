/**
 * Core TypeScript definitions for the bilingual (EN/ID) portfolio.
 * All content lives in `src/data/` and remains strictly separated from UI components.
 */

export type Locale = "en" | "id";

export type LocalizedText = Record<Locale, string>;

export type LocalizedList = Record<Locale, string[]>;

export interface NavItem {
  id: string;
  label: LocalizedText;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  platform: "github" | "linkedin" | "whatsapp" | "email" | "website" | "other";
}

export interface AboutHighlight {
  id: string;
  icon: "web" | "database" | "ml" | "iot";
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProfileData {
  name: string;
  monogram: string;
  logoSrc?: string;
  eyebrow: LocalizedText;
  headlinePrefix: LocalizedText;
  headlineRole: LocalizedText;
  headlineSuffix?: LocalizedText;
  summary: LocalizedText;
  aboutHeading: LocalizedText;
  aboutParagraphs: LocalizedList;
  aboutHighlights: AboutHighlight[];
  location?: LocalizedText;
  availability: LocalizedText;
  primaryCtaLabel: LocalizedText;
  secondaryCtaLabel: LocalizedText;
  stampLabel: LocalizedText;
  floatingRoles: [LocalizedText, LocalizedText];
  marqueeItems: LocalizedList;
  photoSrc?: string;
  photoAlt: LocalizedText;
  aboutPhotoSrc?: string;
  aboutPhotoAlt?: LocalizedText;
  cvUrl?: string;
  cvFileName?: string;
  email?: string;
  socials: SocialLink[];
}

export interface SkillCategory {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  skills: string[];
}

export interface ProjectLink {
  label: LocalizedText;
  href: string;
  kind: "repository" | "demo" | "documentation" | "other";
}

export interface ProjectArchitectureItem {
  layer: LocalizedText;
  description: LocalizedText;
}

export interface ProjectMediaItem {
  src: string;
  alt: LocalizedText;
  caption?: LocalizedText;
}

export interface ProjectItem {
  slug: string;
  title: LocalizedText;
  category: LocalizedText;
  context: LocalizedText;
  role?: LocalizedText;
  shortDescription: LocalizedText;
  overview: LocalizedText;
  techStack: string[];
  features: LocalizedList;
  architecture?: ProjectArchitectureItem[];
  evaluation?: LocalizedList;
  media?: ProjectMediaItem[];
  links?: ProjectLink[];
  featured: boolean;
}

export type ExperienceCategory = "professional" | "academic" | "organizational";

export interface ExperiencePhoto {
  src: string;
  alt: LocalizedText;
  caption?: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  period: LocalizedText;
  category: ExperienceCategory;
  categoryLabel: LocalizedText;
  description: LocalizedText;
  courses?: LocalizedList;
  responsibilities?: LocalizedList;
  relatedProjectSlug?: string;
  relatedProjectLabel?: LocalizedText;
  photos?: ExperiencePhoto[];
}

export type CertificateCategory =
  | "web"
  | "data-ml"
  | "iot-network"
  | "competency";

export interface CertificateItem {
  id: string;
  title: LocalizedText;
  issuer: string;
  program: string;
  certificateNumber?: string;
  issuedDate: LocalizedText;
  trainingHours?: LocalizedText;
  category: CertificateCategory;
  categoryLabel: LocalizedText;
  imageSrc: string;
  imageAlt: LocalizedText;
  syllabusImageSrc?: string;
  syllabusImageAlt?: LocalizedText;
  topics?: LocalizedList;
  credentialUrl?: string;
}

export interface ContactData {
  heading: LocalizedText;
  description: LocalizedText;
  ctaLabel: LocalizedText;
  email?: string;
  socials: SocialLink[];
}
