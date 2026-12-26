"use client";

import { ExternalLink, MapPin, Phone } from "lucide-react";
import { CLINIC_CONFIG } from "@/lib/constants";
import { CONSULTATION_HOURS } from "@/lib/clinic-data";
import { buildWhatsAppAppointmentUrl } from "@/lib/whatsapp";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function ContactContent() {
  const { locale } = useLocale();
  const hasEmbed = Boolean(CLINIC_CONFIG.googleMapsEmbedUrl);
  const waHref = buildWhatsAppAppointmentUrl({
    phoneDigits: CLINIC_CONFIG.whatsappNumber,
    clinicName: CLINIC_CONFIG.name[locale],
    locale,
  });

  return (
    <section className="clinic-section bg-surface-white">
      <Container className="space-y-8">
        <SectionHeading
          eyebrow={locale === "hi" ? "संपर्क करें" : "Get in Touch"}
          title={locale === "hi" ? "क्लिनिक संपर्क" : "Contact the Clinic"}
          description={CLINIC_CONFIG.name[locale]}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="space-y-5 lg:col-span-5">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {locale === "hi" ? "पता" : "Address"}
              </h2>
              <p className="mt-1 text-sm text-ink-dark">{CLINIC_CONFIG.address[locale]}</p>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {locale === "hi" ? "फ़ोन" : "Phone"}
              </h2>
              <p className="mt-1 tabular-nums text-sm text-ink-dark">
                {CLINIC_CONFIG.phoneDisplay}
              </p>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {locale === "hi" ? "परामर्श समय" : "Consultation Hours"}
              </h2>
              <ul className="mt-2 space-y-1.5 text-sm">
                {CONSULTATION_HOURS.map((slot) => (
                  <li key={slot.id} className="flex justify-between gap-3">
                    <span className="text-ink-muted">{slot.days[locale]}</span>
                    <span className="font-medium text-ink-dark">{slot.hours[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <Button variant="whatsapp" href={waHref} target="_blank" rel="noopener noreferrer">
                {locale === "hi" ? "WhatsApp अपॉइंटमेंट" : "WhatsApp Appointment"}
              </Button>
              <Button
                variant="call"
                href={CLINIC_CONFIG.phoneHref || "tel:"}
                leadingIcon={<Phone className="h-4 w-4" aria-hidden="true" />}
              >
                {locale === "hi" ? "कॉल करें" : "Call Now"}
              </Button>
              <Button
                variant="outline"
                href={CLINIC_CONFIG.googleMapsEmbedUrl || "#map-slot"}
                target={hasEmbed ? "_blank" : undefined}
                rel={hasEmbed ? "noopener noreferrer" : undefined}
                leadingIcon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
              >
                {locale === "hi" ? "दिशा-निर्देश" : "Get Directions"}
              </Button>
            </div>
          </Card>

          <div id="map-slot" className="lg:col-span-7">
            {hasEmbed ? (
              <iframe
                title={locale === "hi" ? "क्लिनिक Google Map" : "Clinic Google Maps"}
                src={CLINIC_CONFIG.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full rounded-[0.875rem] border border-line-subtle lg:h-full lg:min-h-96"
              />
            ) : (
              <div className="flex h-80 w-full flex-col items-center justify-center rounded-[0.875rem] border border-dashed border-line-subtle bg-surface-tint p-6 text-center lg:h-full lg:min-h-96">
                <MapPin className="h-6 w-6 text-green-medical" aria-hidden="true" />
                <p className="mt-2 text-sm font-medium text-ink-dark">
                  {locale === "hi"
                    ? "Google Maps एम्बेड प्लेसहोल्डर"
                    : "Google Maps Embed Placeholder"}
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  lib/constants.ts → googleMapsEmbedUrl
                </p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}