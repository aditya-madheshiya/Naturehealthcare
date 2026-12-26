"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BLOG_PREVIEW_DATA } from "@/lib/clinic-data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function BlogIndexContent() {
  const { locale } = useLocale();

  return (
    <section className="clinic-section bg-surface-white">
      <Container className="space-y-8">
        <SectionHeading
          eyebrow={locale === "hi" ? "शैक्षिक लेख" : "Health Education"}
          title={locale === "hi" ? "स्वास्थ्य ब्लॉग" : "Health Blog"}
          description={
            locale === "hi"
              ? "प्लेसहोल्डर लेख — प्रकाशित चिकित्सा सलाह के रूप में न मानें।"
              : "Unverified placeholder articles; not published clinical guidance."
          }
        />

        <div className="grid gap-6 md:grid-cols-3">
          {BLOG_PREVIEW_DATA.map((post) => (
            <Card key={post.id} interactive className="flex flex-col overflow-hidden p-0">
              <div
                role="img"
                aria-label={post.imageAlt[locale]}
                className="flex aspect-[16/10] w-full items-center justify-center border-b border-line-subtle bg-green-soft/60 px-4 text-center text-xs font-medium text-ink-muted"
              >
                {post.imageAlt[locale]}
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-ink-muted">{post.dateLabel[locale]}</span>
                    <Badge tone="gold">{locale === "hi" ? "ड्राफ्ट" : "Placeholder"}</Badge>
                  </div>
                  <h2 className="text-lg font-semibold text-ink-dark">
                    {post.title[locale]}
                  </h2>
                  <p className="text-sm text-ink-muted">{post.excerpt[locale]}</p>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-green-medical hover:underline"
                >
                  <span>{locale === "hi" ? "पूरा पढ़ें" : "Read More"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}