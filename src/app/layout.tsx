import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { LocaleProvider } from "@/components/layout/LocaleProvider";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { PROFILE_DATA } from "@/data/profile";
import {
  DEFAULT_OG_IMAGE,
  getMetadataBase,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "@/lib/site";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: SITE_TITLE,
    template: `%s | ${PROFILE_DATA.name}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    PROFILE_DATA.name,
    "Web Developer",
    "Software Engineering",
    "Frontend Developer",
    "Backend Developer",
    "Computer Science Portfolio",
    "Next.js",
    "React",
    "Laravel",
  ],
  authors: [{ name: PROFILE_DATA.name }],
  creator: PROFILE_DATA.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: "/",
    siteName: SITE_TITLE,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: PROFILE_DATA.aboutPhotoAlt?.en ?? PROFILE_DATA.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <LocaleProvider defaultLocale="en">
          <MotionProvider>{children}</MotionProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
