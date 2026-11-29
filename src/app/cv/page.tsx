import type { Metadata } from "next";
import { CvPrintableView } from "@/components/sections/CvPrintableView";
import {
  CERTIFICATES_DATA,
  CONTACT_DATA,
  EXPERIENCE_DATA,
  PROFILE_DATA,
  PROJECTS_DATA,
  SKILL_CATEGORIES,
} from "@/data";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description: `Curriculum Vitae of ${PROFILE_DATA.name} — ${PROFILE_DATA.headlineRole.en}, ${PROFILE_DATA.headlineSuffix?.en ?? ""}.`,
  alternates: {
    canonical: "/cv",
  },
};

export default function CvPage() {
  return (
    <main>
      <CvPrintableView
        profile={PROFILE_DATA}
        contact={CONTACT_DATA}
        skills={SKILL_CATEGORIES}
        projects={PROJECTS_DATA}
        experience={EXPERIENCE_DATA}
        certificates={CERTIFICATES_DATA}
      />
    </main>
  );
}
