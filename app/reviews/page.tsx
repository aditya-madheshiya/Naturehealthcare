import { buildPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { ReviewsContent } from "@/components/pages/ReviewsContent";

export const metadata = buildPageMetadata({
  title: "Patient Reviews | [Clinic Name Placeholder]",
  description: "Placeholder patient testimonials section until verified feedback is added.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <SiteShell>
      <ReviewsContent />
    </SiteShell>
  );
}