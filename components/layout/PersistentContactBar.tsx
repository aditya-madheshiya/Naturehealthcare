"use client";

import { MessageCircle, Phone } from "lucide-react";
import { CLINIC_CONFIG } from "@/lib/constants";
import { buildWhatsAppAppointmentUrl } from "@/lib/whatsapp";
import type { Locale } from "@/types/clinic";

interface PersistentContactBarProps {
  locale: Locale;
}

export function PersistentContactBar({ locale }: PersistentContactBarProps) {
  const waHref = buildWhatsAppAppointmentUrl({
    phoneDigits: CLINIC_CONFIG.whatsappNumber,
    clinicName: CLINIC_CONFIG.name[locale],
    locale,
  });

  const callLabel = locale === "hi" ? "अभी कॉल करें" : "Call Now";
  const waLabel = locale === "hi" ? "WhatsApp" : "WhatsApp";

  return (
    <>
      {/* Desktop floating actions */}
      <div className="fixed bottom-6 right-6 z-30 hidden flex-col gap-2.5 md:flex">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={waLabel}
          className="inline-flex items-center gap-2 rounded-full bg-wa px-4 py-2.5 text-sm font-semibold text-ink-dark shadow-md transition-colors hover:bg-wa-hover hover:text-surface-white"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{waLabel}</span>
        </a>
        <a
          href={CLINIC_CONFIG.phoneHref || "tel:"}
          aria-label={callLabel}
          className="inline-flex items-center gap-2 rounded-full border border-line-subtle bg-surface-white px-4 py-2.5 text-sm font-semibold text-ink-dark shadow-md transition-colors hover:border-green-medical hover:text-green-medical"
        >
          <Phone className="h-4 w-4 text-green-medical" aria-hidden="true" />
          <span>{callLabel}</span>
        </a>
      </div>

      {/* Mobile compact bottom bar */}
      <div
        role="region"
        aria-label="Quick clinic contact"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-line-subtle bg-surface-white/95 px-3 py-2.5 backdrop-blur-xs md:hidden"
      >
        <a
          href={CLINIC_CONFIG.phoneHref || "tel:"}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[0.625rem] border border-green-medical bg-surface-white px-3 text-sm font-semibold text-green-medical"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>{callLabel}</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[0.625rem] bg-wa px-3 text-sm font-semibold text-ink-dark"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{waLabel}</span>
        </a>
      </div>
    </>
  );
}