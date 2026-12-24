import { DOCTOR_PROFILE } from "@/lib/clinic-data";
import type { Locale } from "@/types/clinic";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

interface DoctorProfileSectionProps {
  locale: Locale;
}

export function DoctorProfileSection({ locale }: DoctorProfileSectionProps) {
  return (
    <section id="about-doctor" className="clinic-section bg-surface-tint">
      <Container>
        <SectionHeading
          eyebrow={locale === "hi" ? "चिकित्सक परिचय" : "Physician Profile"}
          title={locale === "hi" ? "डॉक्टर से मिलें" : "Meet the Doctor"}
          description={
            locale === "hi"
              ? "सत्यापित विवरण आने तक प्लेसहोल्डर जानकारी प्रदर्शित की गई है।"
              : "Placeholder fields shown until verified physician credentials are provided."
          }
        />

        <Card className="mt-8 grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <div
              role="img"
              aria-label={DOCTOR_PROFILE.photoAlt[locale]}
              className="flex aspect-square w-full flex-col items-center justify-center rounded-[0.875rem] border border-dashed border-line-subtle bg-surface-tint p-4 text-center"
            >
              <p className="text-sm font-medium text-ink-dark">
                {locale === "hi" ? "डॉक्टर फ़ोटो प्लेसहोल्डर" : "Doctor Photo Placeholder"}
              </p>
              <p className="mt-1 text-xs text-ink-muted">public/images/doctor.jpg</p>
            </div>
          </div>

          <div className="space-y-4 md:col-span-8">
            <div>
              <h3 className="text-2xl font-semibold text-ink-dark">
                {DOCTOR_PROFILE.name[locale]}
              </h3>
              <p className="mt-1 text-sm font-medium text-green-medical">
                {DOCTOR_PROFILE.qualification[locale]}
              </p>
            </div>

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

            <Button variant="outline" href="#services">
              {locale === "hi" ? "पूरा प्रोफ़ाइल देखें" : "View Full Profile"}
            </Button>
          </div>
        </Card>
      </Container>
    </section>
  );
}