"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import { WhatsAppBookingForm } from "@/components/booking/WhatsAppBookingForm";

export function BookingSectionClient() {
  const { locale } = useLocale();

  return (
    <div className="space-y-4">
      <div className="border-b border-line-subtle pb-3">
        <h2 className="text-lg font-semibold text-ink-dark">
          {locale === "hi" ? "अपॉइंटमेंट विवरण" : "Appointment Details"}
        </h2>
        <p className="mt-1 text-xs text-ink-muted">
          {locale === "hi"
            ? "कोई मेडिकल हिस्ट्री या रिपोर्ट दर्ज न करें।"
            : "Do not enter medical history, diagnoses, or reports."}
        </p>
      </div>
      <WhatsAppBookingForm locale={locale} />
    </div>
  );
}