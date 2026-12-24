import { ExternalLink, MapPin, Phone } from "lucide-react";
import { CLINIC_CONFIG } from "@/lib/constants";
import type { Locale } from "@/types/clinic";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

interface MapLocationSectionProps {
  locale: Locale;
}

export function MapLocationSection({ locale }: MapLocationSectionProps) {
  const hasEmbed = Boolean(CLINIC_CONFIG.googleMapsEmbedUrl);

  return (
    <section id="location" className="clinic-section bg-surface-white">
      <Container>
        <SectionHeading
          eyebrow={locale === "hi" ? "पता और नक़्शा" : "Visit Us"}
          title={locale === "hi" ? "क्लिनिक का स्थान" : "Clinic Location"}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {hasEmbed ? (
              <iframe
                title={locale === "hi" ? "क्लिनिक Google Map" : "Clinic Google Maps"}
                src={CLINIC_CONFIG.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full rounded-[0.875rem] border border-line-subtle sm:h-80"
              />
            ) : (
              <div className="flex h-72 w-full flex-col items-center justify-center rounded-[0.875rem] border border-dashed border-line-subtle bg-surface-tint p-6 text-center sm:h-80">
                <MapPin className="h-6 w-6 text-green-medical" aria-hidden="true" />
                <p className="mt-2 text-sm font-medium text-ink-dark">
                  {locale === "hi"
                    ? "Google Maps एम्बेड प्लेसहोल्डर"
                    : "Google Maps Embed Placeholder"}
                </p>
                <p className="mt-1 max-w-sm text-xs text-ink-muted">
                  {locale === "hi"
                    ? "lib/constants.ts में सत्यापित googleMapsEmbedUrl जोड़ें।"
                    : "Add verified googleMapsEmbedUrl in lib/constants.ts."}
                </p>
              </div>
            )}
          </div>

          <Card className="flex flex-col justify-between lg:col-span-5">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
                  {locale === "hi" ? "पता" : "Address"}
                </h3>
                <p className="mt-1 text-base text-ink-dark">{CLINIC_CONFIG.address[locale]}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
                  {locale === "hi" ? "फ़ोन" : "Phone"}
                </h3>
                <p className="mt-1 tabular-nums text-base text-ink-dark">
                  {CLINIC_CONFIG.phoneDisplay}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                variant="outline"
                href={CLINIC_CONFIG.googleMapsEmbedUrl || "#location"}
                target={hasEmbed ? "_blank" : undefined}
                rel={hasEmbed ? "noopener noreferrer" : undefined}
                leadingIcon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
              >
                {locale === "hi" ? "दिशा-निर्देश देखें" : "Get Directions"}
              </Button>
              <Button
                variant="call"
                href={CLINIC_CONFIG.phoneHref || "tel:"}
                leadingIcon={<Phone className="h-4 w-4" aria-hidden="true" />}
              >
                {locale === "hi" ? "कॉल करें" : "Call Now"}
              </Button>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}