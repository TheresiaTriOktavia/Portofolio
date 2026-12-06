"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink, FileDown, Mail, MapPin, Printer } from "lucide-react";
import { useLocale } from "@/components/layout/LocaleProvider";
import { cn } from "@/lib/utils";
import type {
  CertificateItem,
  ContactData,
  ExperienceItem,
  ProfileData,
  ProjectItem,
  SkillCategory,
} from "@/types/portfolio";

interface CvPrintableViewProps {
  profile: ProfileData;
  contact: ContactData;
  skills: SkillCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  certificates: CertificateItem[];
}

/**
 * Clean ATS-oriented printable & Save-as-PDF resume rendered strictly from verified data.
 */
export function CvPrintableView({
  profile,
  contact,
  skills,
  projects,
  experience,
  certificates,
}: CvPrintableViewProps) {
  const { locale, setLocale } = useLocale();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background py-6 text-foreground sm:py-10 print:bg-white print:py-0">
      {/* Screen-only Action Toolbar */}
      <div className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {locale === "en" ? "Back to Portfolio" : "Kembali ke Portofolio"}
          </span>
        </Link>

        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="CV language switcher"
            className="inline-flex items-center rounded-full border border-border bg-surface p-0.5 text-xs font-semibold"
          >
            {(["en", "id"] as const).map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-full px-3 py-1 uppercase transition-colors cursor-pointer",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {code}
                </button>
              );
            })}
          </div>

          {profile.cvUrl && (
            <a
              href={profile.cvUrl}
              download={profile.cvFileName ?? "CV-Theresia-Tri-Oktavia.pdf"}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground shadow-xs transition-colors hover:bg-primary-hover"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale === "en" ? "Download PDF" : "Unduh PDF"}</span>
            </a>
          )}

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground shadow-xs transition-colors hover:border-primary hover:text-primary cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {locale === "en" ? "Save as PDF / Print" : "Simpan PDF / Cetak"}
            </span>
          </button>
        </div>
      </div>

      {/* Printable Resume Sheet */}
      <article className="mx-auto max-w-4xl rounded-[1.5rem] border border-border bg-surface p-7 shadow-sm sm:p-10 print:max-w-none print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b-2 border-primary pb-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl print:text-black">
                {profile.name}
              </h1>
              <p className="mt-1 text-sm font-semibold text-primary sm:text-base">
                {profile.headlineRole[locale]} ·{" "}
                {profile.headlineSuffix?.[locale]}
              </p>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground print:text-neutral-700">
              {profile.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {profile.location[locale]}
                </span>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-1 hover:text-primary"
                >
                  <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {contact.email}
                </a>
              )}
              {contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-primary"
                >
                  <span>{social.label}</span>
                  <ExternalLink className="h-3 w-3 print:hidden" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-muted-foreground sm:text-sm print:text-neutral-800">
            {profile.summary[locale]}
          </p>
        </header>

        {/* Experience */}
        <section className="mt-6">
          <h2 className="border-b border-border pb-1.5 font-mono text-xs font-bold tracking-widest text-primary uppercase">
            {locale === "en" ? "Experience" : "Pengalaman"}
          </h2>
          <div className="mt-3.5 space-y-4">
            {experience.map((item) => (
              <div key={item.id} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-foreground print:text-black">
                    {item.role[locale]} —{" "}
                    <span className="font-semibold text-accent-text">
                      {item.organization[locale]}
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground print:text-neutral-700">
                    {item.period[locale]}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground print:text-neutral-800">
                  {item.description[locale]}
                </p>
                {item.responsibilities && (
                  <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-xs text-foreground print:text-neutral-800">
                    {item.responsibilities[locale].map((task) => (
                      <li key={task}>{task}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Key Projects */}
        <section className="mt-6">
          <h2 className="border-b border-border pb-1.5 font-mono text-xs font-bold tracking-widest text-primary uppercase">
            {locale === "en" ? "Selected Projects" : "Proyek Pilihan"}
          </h2>
          <div className="mt-3.5 space-y-3.5">
            {projects.map((project) => (
              <div key={project.slug} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-foreground print:text-black">
                    {project.title[locale]}
                  </h3>
                  <span className="font-mono text-[11px] text-muted-foreground print:text-neutral-700">
                    {project.context[locale]}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground print:text-neutral-800">
                  {project.shortDescription[locale]}
                </p>
                <p className="mt-1 font-mono text-[11px] text-primary">
                  {project.techStack.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-6 break-inside-avoid">
          <h2 className="border-b border-border pb-1.5 font-mono text-xs font-bold tracking-widest text-primary uppercase">
            {locale === "en" ? "Technical Skills" : "Keahlian Teknis"}
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {skills.map((category) => (
              <div key={category.id} className="text-xs">
                <p className="font-bold text-foreground print:text-black">
                  {category.title[locale]}
                </p>
                <p className="mt-0.5 text-muted-foreground print:text-neutral-800">
                  {category.skills.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Training & Certificates */}
        <section className="mt-6 break-inside-avoid">
          <h2 className="border-b border-border pb-1.5 font-mono text-xs font-bold tracking-widest text-primary uppercase">
            {locale === "en"
              ? "Certifications & Training"
              : "Sertifikat & Pelatihan"}
          </h2>
          <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 text-xs sm:grid-cols-2">
            {certificates.map((cert) => (
              <li key={cert.id} className="text-foreground print:text-neutral-900">
                <span className="font-semibold">{cert.title[locale]}</span>{" "}
                <span className="text-muted-foreground print:text-neutral-700">
                  ({cert.issuer}, {cert.issuedDate[locale]})
                </span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
