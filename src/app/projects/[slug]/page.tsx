import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectCaseStudy } from "@/components/sections/ProjectCaseStudy";
import {
  NAV_CTA_LABEL,
  NAV_ITEMS,
  PROFILE_DATA,
  PROJECTS_DATA,
} from "@/data";
import { DEFAULT_OG_IMAGE } from "@/lib/site";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return PROJECTS_DATA.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const previewImage = project.media?.[0]?.src ?? DEFAULT_OG_IMAGE;
  const previewAlt = project.media?.[0]?.alt.en ?? project.title.en;
  const canonicalPath = `/projects/${project.slug}`;

  return {
    title: project.title.en,
    description: project.shortDescription.en,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      url: canonicalPath,
      title: `${project.title.en} | ${PROFILE_DATA.name}`,
      description: project.shortDescription.en,
      images: [
        {
          url: previewImage,
          alt: previewAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title.en} | ${PROFILE_DATA.name}`,
      description: project.shortDescription.en,
      images: [previewImage],
    },
  };
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS_DATA.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = PROJECTS_DATA[index];
  const prevProject = index > 0 ? PROJECTS_DATA[index - 1] : null;
  const nextProject =
    index < PROJECTS_DATA.length - 1 ? PROJECTS_DATA[index + 1] : null;

  return (
    <ProjectCaseStudy
      project={project}
      projectIndex={index}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar
        brandName="Theresia"
        monogram={PROFILE_DATA.monogram}
        logoSrc={PROFILE_DATA.logoSrc}
        items={NAV_ITEMS}
        ctaLabel={NAV_CTA_LABEL}
        initialActiveId="projects"
      />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
              <div className="h-64 animate-pulse rounded-[2rem] bg-surface-muted" />
            </div>
          }
        >
          <ProjectDetailContent params={params} />
        </Suspense>
      </main>

      <Footer profile={PROFILE_DATA} navItems={NAV_ITEMS} />
    </div>
  );
}
