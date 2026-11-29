import type { LocalizedText, NavItem } from "@/types/portfolio";

export const NAV_ITEMS: NavItem[] = [
  {
    id: "home",
    label: { en: "Home", id: "Beranda" },
    href: "/#home",
  },
  {
    id: "about",
    label: { en: "About", id: "Tentang" },
    href: "/#about",
  },
  {
    id: "skills",
    label: { en: "Skills", id: "Keahlian" },
    href: "/#skills",
  },
  {
    id: "projects",
    label: { en: "Projects", id: "Proyek" },
    href: "/#projects",
  },
  {
    id: "experience",
    label: { en: "Experience", id: "Pengalaman" },
    href: "/#experience",
  },
  {
    id: "certifications",
    label: { en: "Certificates", id: "Sertifikat" },
    href: "/#certifications",
  },
];

export const NAV_CTA_LABEL: LocalizedText = {
  en: "Contact Me",
  id: "Hubungi Saya",
};
