"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { CLINIC_CONFIG } from "@/lib/constants";
import { NAV_ITEMS } from "@/lib/clinic-data";
import { buildWhatsAppAppointmentUrl } from "@/lib/whatsapp";
import type { Locale } from "@/types/clinic";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

interface HeaderProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function Header({ locale, onLocaleChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const waHref = buildWhatsAppAppointmentUrl({
    phoneDigits: CLINIC_CONFIG.whatsappNumber,
    clinicName: CLINIC_CONFIG.name[locale],
    locale,
  });

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line-subtle bg-surface-white">
      <Container className="flex min-h-16 items-center justify-between gap-3 py-2">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-2.5 text-left font-semibold text-ink-dark"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.625rem] border border-line-subtle bg-green-soft text-sm font-bold text-green-medical"
          >
            +
          </span>
          <span className="truncate text-sm sm:text-base">
            {CLINIC_CONFIG.name[locale]}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-green-medical"
            >
              {item.label[locale]}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <LanguageSwitcher locale={locale} onChange={onLocaleChange} />
          <Button
            variant="whatsapp"
            size="sm"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {locale === "hi" ? "WhatsApp अपॉइंटमेंट" : "WhatsApp Booking"}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="relative z-50 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.625rem] border border-line-subtle bg-surface-white text-ink-dark touch-manipulation md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </Container>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="relative z-50 border-t border-line-subtle bg-surface-white shadow-md md:hidden"
        >
          <Container className="flex flex-col gap-3 py-4">
            <div className="flex items-center justify-between border-b border-line-subtle pb-2.5">
              <span className="text-xs font-medium text-ink-muted">
                {locale === "hi" ? "भाषा चुनें" : "Language"}
              </span>
              <LanguageSwitcher locale={locale} onChange={onLocaleChange} />
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-[0.5rem] px-3 py-2.5 text-sm font-medium text-ink-dark transition-colors hover:bg-surface-tint"
                >
                  {item.label[locale]}
                </Link>
              ))}
            </nav>

            <Button
              variant="whatsapp"
              size="md"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-1 w-full"
            >
              {locale === "hi" ? "WhatsApp अपॉइंटमेंट" : "WhatsApp Booking"}
            </Button>
          </Container>
        </div>
      )}
    </header>
  );
}