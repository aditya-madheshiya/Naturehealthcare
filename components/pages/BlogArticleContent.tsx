"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CLINIC_CONFIG } from "@/lib/constants";
import { BLOG_PREVIEW_DATA, DISCLAIMER_COPY } from "@/lib/clinic-data";
import { buildWhatsAppAppointmentUrl } from "@/lib/whatsapp";
import type { BlogPreviewItem } from "@/types/content";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MedicalDisclaimer } from "@/components/ui/MedicalDisclaimer";

export function BlogArticleContent({ post }: { post: BlogPreviewItem }) {
  const { locale } = useLocale();
  const related = BLOG_PREVIEW_DATA.filter((item) => item.slug !== post.slug).slice(0, 2);
  const waHref = buildWhatsAppAppointmentUrl({
    phoneDigits: CLINIC_CONFIG.whatsappNumber,
    clinicName: CLINIC_CONFIG.name[locale],
    locale,
  });

  return (
    <article className="clinic-section bg-surface-white">
      <Container className="max-w-4xl space-y-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-green-medical hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{locale === "hi" ? "ब्लॉग सूची" : "Back to Health Blog"}</span>
        </Link>

        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <Badge tone="gold">{locale === "hi" ? "प्लेसहोल्डर" : "Placeholder Draft"}</Badge>
            <span>{post.dateLabel[locale]}</span>
            <span>•</span>
            <span>{post.attribution[locale]}</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-ink-dark sm:text-4xl">
            {post.title[locale]}
          </h1>
          <p className="text-base text-ink-muted">{post.excerpt[locale]}</p>
        </header>

        <div
          role="img"
          aria-label={post.imageAlt[locale]}
          className="flex aspect-[16/9] w-full items-center justify-center rounded-[0.875rem] border border-dashed border-line-subtle bg-surface-tint px-4 text-center text-sm text-ink-muted"
        >
          {post.imageAlt[locale]}
        </div>

        <div className="space-y-4 text-base leading-relaxed text-ink-dark">
          {post.bodyParagraphs.map((para, idx) => (
            <p key={idx}>{para[locale]}</p>
          ))}
        </div>

        <MedicalDisclaimer
          title={DISCLAIMER_COPY.title[locale]}
          body={DISCLAIMER_COPY.body[locale]}
        />

        <Card className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-ink-dark">
              {locale === "hi" ? "परामर्श का अनुरोध करें" : "Have questions about your visit?"}
            </h2>
            <p className="text-sm text-ink-muted">
              {locale === "hi"
                ? "WhatsApp या फ़ोन के माध्यम से क्लिनिक से संपर्क करें।"
                : "Reach out to the clinic directly over WhatsApp or phone."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button variant="whatsapp" href={waHref} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </Button>
            <Button variant="call" href={CLINIC_CONFIG.phoneHref || "tel:"}>
              {locale === "hi" ? "कॉल करें" : "Call Now"}
            </Button>
          </div>
        </Card>

        <section className="space-y-4 border-t border-line-subtle pt-8">
          <h2 className="text-lg font-semibold text-ink-dark">
            {locale === "hi" ? "अन्य लेख" : "Related Articles"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Card key={item.id} interactive className="flex flex-col justify-between">
                <div>
                  <p className="text-xs text-ink-muted">{item.dateLabel[locale]}</p>
                  <h3 className="mt-1 text-base font-semibold text-ink-dark">
                    {item.title[locale]}
                  </h3>
                </div>
                <Link
                  href={`/blog/${item.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-green-medical hover:underline"
                >
                  <span>{locale === "hi" ? "पढ़ें" : "Read Article"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Card>
            ))}
          </div>
        </section>
      </Container>
    </article>
  );
}