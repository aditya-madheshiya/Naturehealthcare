import { ArrowRight } from "lucide-react";
import { BLOG_PREVIEW_DATA } from "@/lib/clinic-data";
import type { Locale } from "@/types/clinic";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

interface BlogPreviewSectionProps {
  locale: Locale;
}

export function BlogPreviewSection({ locale }: BlogPreviewSectionProps) {
  return (
    <section id="blog" className="clinic-section bg-surface-tint">
      <Container>
        <SectionHeading
          eyebrow={locale === "hi" ? "जानकारी" : "Health Education"}
          title={locale === "hi" ? "स्वास्थ्य ब्लॉग" : "Health Blog"}
        />

        <div className="mt-8 grid gap-6 md:grid-cols-3">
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
                <div>
                  <p className="text-xs font-medium text-ink-muted">{post.dateLabel[locale]}</p>
                  <h3 className="mt-2 text-lg font-semibold text-ink-dark">
                    {post.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted">{post.excerpt[locale]}</p>
                </div>
                <a
                  href="#privacy-note"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-green-medical hover:underline"
                >
                  <span>{locale === "hi" ? "पूरा पढ़ें" : "Read More"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}