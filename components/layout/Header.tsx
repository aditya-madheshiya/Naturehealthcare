"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();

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

  const isActiveHref = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line-subtle bg-surface-white/95 backdrop-blur-sm">
      <Container className="flex min-h-20 items-center justify-between gap-3 py-2">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center overflow-hidden"
        >
          <Image
            src="/images/nature-health-care-logo.webp"
            alt={
              locale === "hi"
                ? "नेचर हेल्थ केयर — प्राकृतिक, सुरक्षित, प्रभावी"
                : "Nature Health Care — Natural, Safe, Effective"
            }
            width={1600}
            height={520}
            sizes="(max-width: 640px) 220px, (max-width: 1280px) 300px, 360px"
            priority
            className="h-14 w-[220px] object-contain object-left sm:h-16 sm:w-[300px] xl:h-[68px] xl:w-[360px]"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 xl:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActiveHref(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap py-1.5 text-[14px] tracking-tight transition-colors ${
                  locale === "hi" ? "font-semibold leading-snug" : "font-semibold"
                } ${
                  active
                    ? "text-green-medical after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-green-medical"
                    : "text-ink-dark/80 hover:text-green-medical after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-green-medical/70 after:transition-transform after:duration-200 hover:after:scale-x-100"
                }`}
              >
                {item.label[locale]}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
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
              {NAV_ITEMS.map((item) => {
                const active = isActiveHref(item.href);
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-[0.5rem] px-3 py-2.5 text-[15px] tracking-tight transition-colors ${
                      locale === "hi" ? "font-semibold" : "font-semibold"
                    } ${
                      active
                        ? "bg-green-soft text-green-medical"
                        : "text-ink-dark hover:bg-surface-tint"
                    }`}
                  >
                    {item.label[locale]}
                  </Link>
                );
              })}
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