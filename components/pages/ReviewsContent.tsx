"use client";

import { CLINIC_CONFIG } from "@/lib/constants";
import { REVIEWS_PLACEHOLDER_DATA } from "@/lib/clinic-data";
import { buildWhatsAppAppointmentUrl } from "@/lib/whatsapp";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function ReviewsContent() {
  const { locale } = useLocale();
  const waHref = buildWhatsAppAppointmentUrl({
    phoneDigits: CLINIC_CONFIG.whatsappNumber,
    clinicName: CLINIC_CONFIG.name[locale],
    locale,
  });

  return (
    <section className="clinic-section bg-surface-white">
      <Container className="space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={locale === "hi" ? "रोगी प्रतिक्रिया" : "Testimonials"}
            title={locale === "hi" ? "रोगी समीक्षाएं" : "Patient Reviews"}
            description={
              locale === "hi"
                ? "कोई नकली समीक्षा या रेटिंग नहीं; सत्यापित प्रतिक्रिया जुड़ने तक प्लेसहोल्डर कार्ड।"
                : "No fabricated reviews or ratings; placeholder entries until verified patient feedback is supplied."
            }
          />
          <Button variant="whatsapp" href={waHref} target="_blank" rel="noopener noreferrer">
            {locale === "hi" ? "अपॉइंटमेंट अनुरोध" : "Request Appointment"}
          </Button>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {REVIEWS_PLACEHOLDER_DATA.map((item) => (
            <Card key={item.id} className="flex flex-col justify-between">
              <div className="space-y-3">
                <Badge tone="neutral">
                  {locale === "hi" ? "प्लेसहोल्डर" : "Placeholder"}
                </Badge>
                <p className="text-sm leading-relaxed text-ink-dark">{item.quote[locale]}</p>
              </div>
              <p className="mt-5 text-xs font-semibold text-ink-muted">
                {item.patientDisplay[locale]}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}