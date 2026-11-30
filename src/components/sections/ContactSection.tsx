"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useLocale } from "@/components/layout/LocaleProvider";
import { FadeIn } from "@/components/motion/FadeIn";
import type { ContactData } from "@/types/portfolio";

interface ContactSectionProps {
  contact: ContactData;
  availability: { en: string; id: string };
}

/**
 * Contact CTA banner styled in Deep Maroon with Dusty Rose accents.
 */
export function ContactSection({ contact, availability }: ContactSectionProps) {
  const { locale } = useLocale();
  const [copied, setCopied] = useState(false);
  const hasDirectChannels = Boolean(contact.email) || contact.socials.length > 0;

  async function handleCopyEmail() {
    if (!contact.email || typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }

    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-[2rem] bg-primary p-8 text-primary-foreground shadow-lg sm:p-12 lg:p-14">
            {/* Decorative Dusty Rose Organic Accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-accent/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-accent/10"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center rounded-2xl bg-accent px-3.5 py-1.5 text-xs font-semibold leading-snug text-accent-foreground sm:rounded-full sm:py-1">
                  {availability[locale]}
                </span>

                <h2
                  id="contact-heading"
                  className="mt-4 text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl"
                >
                  {contact.heading[locale]}
                </h2>

                <p className="mt-3 max-w-lg text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                  {contact.description[locale]}
                </p>
              </div>

              <div className="flex flex-col items-stretch gap-3.5 sm:items-start lg:col-span-6 lg:items-end">
                {contact.email && (
                  <div className="flex w-full items-center justify-between gap-2 rounded-full bg-background p-1.5 pl-4 text-primary shadow-sm sm:w-auto sm:justify-start sm:pl-5">
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex min-w-0 items-center gap-2.5 py-2 pr-1 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{contact.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={
                        locale === "en" ? "Copy email address" : "Salin alamat email"
                      }
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-surface-muted px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{locale === "en" ? "Copied" : "Disalin"}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{locale === "en" ? "Copy" : "Salin"}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {contact.socials.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2.5 sm:justify-start lg:justify-end">
                    {contact.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/8 px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}

                {!hasDirectChannels && (
                  <div className="rounded-2xl border border-primary-foreground/20 bg-primary-foreground/8 px-5 py-3.5 text-xs leading-relaxed text-primary-foreground/90">
                    <p className="font-semibold text-accent">
                      {locale === "en"
                        ? "Open for professional opportunities"
                        : "Terbuka untuk peluang profesional"}
                    </p>
                    <p className="mt-0.5 text-primary-foreground/75">
                      {locale === "en"
                        ? "Direct email and social links will be linked here soon."
                        : "Tautan email dan media sosial akan segera ditautkan di sini."}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
