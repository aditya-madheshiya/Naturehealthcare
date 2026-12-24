import { ArrowRight, ClipboardCheck, HeartPulse, ShieldCheck, Stethoscope } from "lucide-react";
import { SERVICES_DATA } from "@/lib/clinic-data";
import type { Locale } from "@/types/clinic";
import type { ClinicServiceItem } from "@/types/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

interface ServicesGridProps {
  locale: Locale;
}

function ServiceIcon({ name }: { name: ClinicServiceItem["iconName"] }) {
  const icons = {
    stethoscope: Stethoscope,
    clipboardCheck: ClipboardCheck,
    heartPulse: HeartPulse,
    shieldCheck: ShieldCheck,
  };
  const Icon = icons[name];
  return <Icon className="h-5 w-5 text-green-medical" aria-hidden="true" />;
}

export function ServicesGrid({ locale }: ServicesGridProps) {
  return (
    <section id="services" className="clinic-section bg-surface-white">
      <Container>
        <SectionHeading
          eyebrow={locale === "hi" ? "क्लिनिक सेवाएं" : "Clinical Services"}
          title={locale === "hi" ? "सेवाएं और उपचार" : "Services & Treatments"}
          description={
            locale === "hi"
              ? "अनुमोदित सेवा सूची जुड़ने तक प्लेसहोल्डर कार्ड।"
              : "Placeholder service cards ready for approved clinic offerings."
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES_DATA.map((service) => (
            <Card key={service.id} interactive className="flex flex-col justify-between">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-[0.625rem] bg-green-soft">
                  <ServiceIcon name={service.iconName} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink-dark">
                  {service.title[locale]}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{service.summary[locale]}</p>
              </div>
              <a
                href="#location"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-green-medical hover:underline"
              >
                <span>{locale === "hi" ? "और जानें" : "Learn More"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}