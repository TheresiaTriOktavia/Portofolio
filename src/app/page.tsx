import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import {
  CERTIFICATES_DATA,
  CERTIFICATES_SECTION_META,
  CONTACT_DATA,
  EXPERIENCE_DATA,
  EXPERIENCE_SECTION_META,
  NAV_CTA_LABEL,
  NAV_ITEMS,
  PROFILE_DATA,
  PROJECTS_DATA,
  SKILL_CATEGORIES,
} from "@/data";
import { getSiteUrl } from "@/lib/site";

function buildPersonJsonLd() {
  const siteUrl = getSiteUrl();
  const sameAs = CONTACT_DATA.socials
    .filter((social) => social.platform !== "whatsapp")
    .map((social) => social.href);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE_DATA.name,
    url: siteUrl,
    jobTitle: PROFILE_DATA.headlineRole.en,
    description: PROFILE_DATA.summary.en,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universitas Lampung",
    },
    ...(CONTACT_DATA.email ? { email: `mailto:${CONTACT_DATA.email}` } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export default function HomePage() {
  const personJsonLd = buildPersonJsonLd();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Navbar
        brandName="Theresia"
        monogram={PROFILE_DATA.monogram}
        logoSrc={PROFILE_DATA.logoSrc}
        items={NAV_ITEMS}
        ctaLabel={NAV_CTA_LABEL}
      />

      <main className="flex-1">
        <HeroSection profile={PROFILE_DATA} />
        <AboutSection profile={PROFILE_DATA} />
        <SkillsSection categories={SKILL_CATEGORIES} />
        <ProjectsSection projects={PROJECTS_DATA} />
        <ExperienceSection
          meta={EXPERIENCE_SECTION_META}
          items={EXPERIENCE_DATA}
        />
        <CertificationsSection
          meta={CERTIFICATES_SECTION_META}
          items={CERTIFICATES_DATA}
        />
        <ContactSection
          contact={CONTACT_DATA}
          availability={PROFILE_DATA.availability}
        />
      </main>

      <Footer profile={PROFILE_DATA} navItems={NAV_ITEMS} />
    </div>
  );
}
