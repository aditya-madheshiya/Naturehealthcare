"use client";

import Link from "next/link";
import { ArrowRight, ClipboardCheck, HeartPulse, ShieldCheck, Stethoscope } from "lucide-react";
import { CLINIC_CONFIG } from "@/lib/constants";
import { SERVICES_DATA } from "@/lib/clinic-data";
import { buildWhatsAppAppointmentUrl } from "@/lib/whatsapp";
import type { ClinicServiceItem } from "@/types/content";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

function ServiceIcon({ name }: { name: ClinicServiceItem["iconName"] }) {
  const map = {
    stethoscope: Stethoscope,
    clipboardCheck: ClipboardCheck,
    heartPulse: HeartPulse,
    shieldCheck: ShieldCheck,
  };
  const Icon = map[name];
  return <Icon className="h-5 w-5 text-green-medical" aria-hidden="true" />;
}

export function ServicesContent() {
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
            eyebrow={locale === "hi" ? "क्लिनिक सेवाएं" : "Clinical Directory"}
            title={locale === "hi" ? "सभी सेवाएं और उपचार" : "Services & Treatments"}
            description={
              locale === "hi"
                ? "सत्यापित सेवा विवरण जुड़ने तक प्लेसहोल्डर सूची।"
                : "Placeholder listing ready for verified clinic service descriptions."
            }
          />
          <Button variant="whatsapp" href={waHref} target="_blank" rel="noopener noreferrer">
            {locale === "hi" ? "WhatsApp अपॉइंटमेंट" : "WhatsApp Appointment"}
          </Button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.map((service) => (
            <Card key={service.id} interactive className="flex flex-col justify-between">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-[0.625rem] bg-green-soft">
                  <ServiceIcon name={service.iconName} />
                </div>
                <h2 className="mt-4 text-lg font-semibold text-ink-dark">
                  {service.title[locale]}
                </h2>
                <p className="mt-2 text-sm text-ink-muted">{service.summary[locale]}</p>
              </div>
              <Link
                href={`/services/${service.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-green-medical hover:underline"
              >
                <span>{locale === "hi" ? "विवरण देखें" : "Learn More"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}