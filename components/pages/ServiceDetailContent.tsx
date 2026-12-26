"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CLINIC_CONFIG } from "@/lib/constants";
import { DOCTOR_PROFILE, SERVICES_DATA } from "@/lib/clinic-data";
import { buildWhatsAppAppointmentUrl } from "@/lib/whatsapp";
import type { ClinicServiceItem } from "@/types/content";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function ServiceDetailContent({ service }: { service: ClinicServiceItem }) {
  const { locale } = useLocale();
  const related = SERVICES_DATA.filter((item) => item.slug !== service.slug).slice(0, 3);
  const waHref = buildWhatsAppAppointmentUrl({
    phoneDigits: CLINIC_CONFIG.whatsappNumber,
    clinicName: CLINIC_CONFIG.name[locale],
    locale,
    serviceTitle: service.title[locale],
  });

  return (
    <section className="clinic-section bg-surface-white">
      <Container className="space-y-10">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-green-medical hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{locale === "hi" ? "सभी सेवाएं" : "All Services"}</span>
        </Link>

        <SectionHeading
          eyebrow={locale === "hi" ? "सेवा विवरण" : "Service Overview"}
          title={service.title[locale]}
          description={service.summary[locale]}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="space-y-5 lg:col-span-8">
            <h2 className="text-lg font-semibold text-ink-dark">
              {locale === "hi" ? "विस्तृत जानकारी" : "Detailed Description"}
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              {service.detailedDescription[locale]}
            </p>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
                {locale === "hi" ? "तैयारी के बिंदु" : "Visit Preparation Notes"}
              </h3>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-ink-dark">
                {service.preparationNotes.map((note, idx) => (
                  <li key={idx}>{note[locale]}</li>
                ))}
              </ul>
            </div>
          </Card>

          <Card className="flex flex-col justify-between space-y-5 lg:col-span-4">
            <div className="space-y-2">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
                {locale === "hi" ? "परामर्श एवं क्लिनिक" : "Physician & Clinic"}
              </h2>
              <p className="text-base font-semibold text-ink-dark">
                {DOCTOR_PROFILE.name[locale]}
              </p>
              <p className="text-sm text-ink-muted">{CLINIC_CONFIG.name[locale]}</p>
              <p className="text-xs text-ink-muted">{CLINIC_CONFIG.address[locale]}</p>
            </div>

            <div className="flex flex-col gap-2.5">
              <Button variant="whatsapp" href={waHref} target="_blank" rel="noopener noreferrer">
                {locale === "hi" ? "WhatsApp पर अपॉइंटमेंट" : "Book via WhatsApp"}
              </Button>
              <Button variant="call" href={CLINIC_CONFIG.phoneHref || "tel:"}>
                {locale === "hi" ? "अभी कॉल करें" : "Call Now"}
              </Button>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-ink-dark">
            {locale === "hi" ? "अन्य सेवाएं" : "Related Services"}
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <Card key={item.id} interactive className="flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-semibold text-ink-dark">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted">{item.summary[locale]}</p>
                </div>
                <Link
                  href={`/services/${item.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-green-medical hover:underline"
                >
                  <span>{locale === "hi" ? "देखें" : "View Service"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}