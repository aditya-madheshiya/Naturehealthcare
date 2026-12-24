import { REVIEWS_PLACEHOLDER_DATA } from "@/lib/clinic-data";
import type { Locale } from "@/types/clinic";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface ReviewsSectionProps {
  locale: Locale;
}

export function ReviewsSection({ locale }: ReviewsSectionProps) {
  return (
    <section id="reviews" className="clinic-section bg-surface-white">
      <Container>
        <SectionHeading
          eyebrow={locale === "hi" ? "रोगी प्रतिक्रिया" : "Patient Feedback"}
          title={locale === "hi" ? "रोगी समीक्षाएं" : "Patient Reviews"}
          description={
            locale === "hi"
              ? "सत्यापित समीक्षाएं जुड़ने तक प्लेसहोल्डर कार्ड दिखाए गए हैं (कोई नकली रेटिंग नहीं)।"
              : "Placeholder cards until authentic patient feedback is supplied (no fabricated ratings)."
          }
        />

        <div className="mt-8 grid gap-5 md:grid-cols-3">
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