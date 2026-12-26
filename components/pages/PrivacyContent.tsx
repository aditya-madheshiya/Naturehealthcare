"use client";

import { PRIVACY_SECTIONS, DISCLAIMER_COPY } from "@/lib/clinic-data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { MedicalDisclaimer } from "@/components/ui/MedicalDisclaimer";

export function PrivacyContent() {
  const { locale } = useLocale();

  return (
    <section className="clinic-section bg-surface-white">
      <Container className="max-w-4xl space-y-6">
        <SectionHeading
          eyebrow={locale === "hi" ? "गोपनीयता" : "Privacy Notice"}
          title={locale === "hi" ? "गोपनीयता नीति" : "Privacy Policy"}
          description={
            locale === "hi"
              ? "यह एक फ्रंटएंड-केवल क्लिनिक वेबसाइट है; कानूनी अनुपालन का दावा नहीं किया गया है।"
              : "Informational frontend-only notice; not a verified legal compliance statement."
          }
        />

        <div className="space-y-4">
          {PRIVACY_SECTIONS.map((sec) => (
            <Card key={sec.id}>
              <h2 className="text-base font-semibold text-ink-dark">{sec.heading[locale]}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{sec.body[locale]}</p>
            </Card>
          ))}
        </div>

        <MedicalDisclaimer
          title={DISCLAIMER_COPY.title[locale]}
          body={DISCLAIMER_COPY.body[locale]}
        />
      </Container>
    </section>
  );
}