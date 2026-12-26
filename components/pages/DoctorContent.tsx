"use client";

import { Stethoscope } from "lucide-react";
import { CLINIC_CONFIG } from "@/lib/constants";
import { DOCTOR_PROFILE, CONSULTATION_HOURS } from "@/lib/clinic-data";
import { buildWhatsAppAppointmentUrl } from "@/lib/whatsapp";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function DoctorContent() {
  const { locale } = useLocale();
  const waHref = buildWhatsAppAppointmentUrl({
    phoneDigits: CLINIC_CONFIG.whatsappNumber,
    clinicName: CLINIC_CONFIG.name[locale],
    locale,
  });

  return (
    <section className="clinic-section bg-surface-white">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow={locale === "hi" ? "चिकित्सक प्रोफ़ाइल" : "Physician Profile"}
          title={DOCTOR_PROFILE.name[locale]}
          description={DOCTOR_PROFILE.qualification[locale]}
        />

        <Card className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <div
              role="img"
              aria-label={DOCTOR_PROFILE.photoAlt[locale]}
              className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-[0.875rem] border border-dashed border-line-subtle bg-surface-tint p-5 text-center"
            >
              <Badge tone="green">next/image slot</Badge>
              <p className="mt-3 text-sm font-medium text-ink-dark">
                {locale === "hi" ? "डॉक्टर पोर्ट्रेट प्लेसहोल्डर" : "Doctor Portrait Placeholder"}
              </p>
              <p className="mt-1 text-xs text-ink-muted">public/images/doctor-portrait.jpg</p>
            </div>
          </div>

          <div className="space-y-5 md:col-span-8">
            <dl className="grid gap-3 rounded-[0.75rem] border border-line-subtle bg-surface-tint p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase tracking-wider text-ink-muted">
                  {locale === "hi" ? "विशेषज्ञता" : "Specialization"}
                </dt>
                <dd className="mt-0.5 font-medium text-ink-dark">
                  {DOCTOR_PROFILE.specialization[locale]}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-ink-muted">
                  {locale === "hi" ? "अनुभव" : "Experience"}
                </dt>
                <dd className="mt-0.5 font-medium text-ink-dark">
                  {DOCTOR_PROFILE.experience[locale]}
                </dd>
              </div>
            </dl>

            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              {DOCTOR_PROFILE.summary[locale]}
            </p>

            <div>
              <h2 className="text-base font-semibold text-ink-dark">
                {locale === "hi" ? "विशेषज्ञता के क्षेत्र" : "Areas of Expertise"}
              </h2>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {DOCTOR_PROFILE.expertise.map((area, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 rounded-[0.625rem] border border-line-subtle bg-surface-tint px-3.5 py-2.5 text-sm text-ink-dark"
                  >
                    <Stethoscope className="h-4 w-4 shrink-0 text-green-medical" aria-hidden="true" />
                    <span>{area[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button variant="whatsapp" href={waHref} target="_blank" rel="noopener noreferrer">
                {locale === "hi" ? "WhatsApp पर संपर्क करें" : "Book via WhatsApp"}
              </Button>
              <Button variant="call" href={CLINIC_CONFIG.phoneHref || "tel:"}>
                {locale === "hi" ? "अभी कॉल करें" : "Call Now"}
              </Button>
            </div>
          </div>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <h2 className="text-lg font-semibold text-ink-dark">
              {locale === "hi" ? "परामर्श जानकारी" : "Consultation Information"}
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              {DOCTOR_PROFILE.consultationNote[locale]}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {CONSULTATION_HOURS.map((slot) => (
                <li key={slot.id} className="flex justify-between gap-4 border-b border-line-subtle pb-2">
                  <span className="text-ink-muted">{slot.days[locale]}</span>
                  <span className="font-medium text-ink-dark">{slot.hours[locale]}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-ink-dark">
              {locale === "hi" ? "क्लिनिक विवरण" : "Clinic Information"}
            </h2>
            <p className="mt-2 text-base font-medium text-ink-dark">
              {CLINIC_CONFIG.name[locale]}
            </p>
            <p className="mt-1 text-sm text-ink-muted">{CLINIC_CONFIG.address[locale]}</p>
            <p className="mt-3 text-sm tabular-nums text-ink-dark">
              {CLINIC_CONFIG.phoneDisplay}
            </p>
          </Card>
        </div>
      </Container>
    </section>
  );
}