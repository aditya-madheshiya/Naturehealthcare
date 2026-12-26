import Image from "next/image";
import Link from "next/link";
import { CLINIC_CONFIG } from "@/lib/constants";
import { NAV_ITEMS, SERVICES_DATA, DISCLAIMER_COPY } from "@/lib/clinic-data";
import { buildWhatsAppAppointmentUrl } from "@/lib/whatsapp";
import type { Locale } from "@/types/clinic";
import { Container } from "@/components/ui/Container";
import { MedicalDisclaimer } from "@/components/ui/MedicalDisclaimer";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const waHref = buildWhatsAppAppointmentUrl({
    phoneDigits: CLINIC_CONFIG.whatsappNumber,
    clinicName: CLINIC_CONFIG.name[locale],
    locale,
  });

  return (
    <footer className="border-t border-line-subtle bg-surface-tint pb-24 pt-14 md:pb-12">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/nature-health-care-logo.webp"
                alt={
                  locale === "hi"
                    ? "नेचर हेल्थ केयर — प्राकृतिक, सुरक्षित, प्रभावी"
                    : "Nature Health Care — Natural, Safe, Effective"
                }
                width={1600}
                height={520}
                sizes="(max-width: 640px) 240px, 340px"
                className="h-16 w-[240px] object-contain object-left sm:h-[72px] sm:w-[340px]"
              />
            </Link>
            <p className="text-sm text-ink-muted">
              {locale === "hi"
                ? "प्लेसहोल्डर विवरण: द्विभाषी रोगी जानकारी और WhatsApp अपॉइंटमेंट अनुरोध।"
                : "Placeholder summary: Bilingual clinic overview and WhatsApp appointment requests."}
            </p>
            <p className="text-xs text-ink-muted">{CLINIC_CONFIG.address[locale]}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-dark">
              {locale === "hi" ? "त्वरित लिंक" : "Quick Links"}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link href={item.href} className="hover:text-green-medical">
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-dark">
              {locale === "hi" ? "सेवाएं" : "Services"}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-green-medical"
                  >
                    {service.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 text-sm">
            <h3 className="font-semibold text-ink-dark">
              {locale === "hi" ? "संपर्क" : "Contact"}
            </h3>
            <p className="tabular-nums text-ink-muted">{CLINIC_CONFIG.phoneDisplay}</p>
            <div className="flex flex-col gap-2 pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-green-medical hover:underline"
              >
                {locale === "hi" ? "WhatsApp अपॉइंटमेंट" : "WhatsApp Appointment"}
              </a>
              <a
                href={CLINIC_CONFIG.phoneHref || "tel:"}
                className="font-medium text-ink-dark hover:text-green-medical"
              >
                {locale === "hi" ? "अभी कॉल करें" : "Call Now"}
              </a>
              <Link href="/privacy" className="text-ink-muted hover:text-ink-dark">
                {locale === "hi" ? "गोपनीयता नीति" : "Privacy Policy"}
              </Link>
            </div>
          </div>
        </div>

        <MedicalDisclaimer
          title={DISCLAIMER_COPY.title[locale]}
          body={DISCLAIMER_COPY.body[locale]}
          className="mt-10"
        />

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-line-subtle pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {CLINIC_CONFIG.name[locale]}.{" "}
            {locale === "hi" ? "सर्वाधिकार सुरक्षित।" : "All rights reserved."}
          </p>
          <p>{locale === "hi" ? "फ्रंटएंड-केवल पूर्वावलोकन" : "Frontend-only preview"}</p>
        </div>
      </Container>
    </footer>
  );
}