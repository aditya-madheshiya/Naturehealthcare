import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { CLINIC_CONFIG } from "@/lib/constants";
import { HERO_COPY } from "@/lib/clinic-data";
import { buildWhatsAppAppointmentUrl } from "@/lib/whatsapp";
import type { Locale } from "@/types/clinic";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const waHref = buildWhatsAppAppointmentUrl({
    phoneDigits: CLINIC_CONFIG.whatsappNumber,
    clinicName: CLINIC_CONFIG.name[locale],
    locale,
  });

  return (
    <section id="top" className="clinic-section bg-surface-white">
      <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-5 lg:col-span-6">
          <Badge tone="gold">{HERO_COPY.eyebrow[locale]}</Badge>
          <h1 className="text-3xl font-semibold tracking-tight text-ink-dark sm:text-4xl lg:text-5xl">
            {HERO_COPY.heading[locale]}
          </h1>
          <p className="max-w-xl text-base text-ink-muted sm:text-lg">
            {HERO_COPY.description[locale]}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button
              variant="whatsapp"
              size="lg"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {HERO_COPY.primaryCta[locale]}
            </Button>
            <Button variant="call" size="lg" href={CLINIC_CONFIG.phoneHref || "tel:"}>
              {HERO_COPY.callCta[locale]}
            </Button>
          </div>

          <div className="flex items-center gap-2 pt-2 text-xs text-ink-muted sm:text-sm">
            <ShieldCheck className="h-4 w-4 shrink-0 text-green-medical" aria-hidden="true" />
            <span>{HERO_COPY.trustNote[locale]}</span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[1rem] border border-line-subtle bg-surface-white clinic-card-shadow">
            <Image
              src="/images/hero-clinic.jpg"
              alt={HERO_COPY.imageCaption[locale]}
              width={1200}
              height={675}
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}