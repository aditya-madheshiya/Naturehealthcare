import { buildPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { BlogIndexContent } from "@/components/pages/BlogIndexContent";

export const metadata = buildPageMetadata({
  title: "Health Blog | [Clinic Name Placeholder]",
  description: "Placeholder health blog index with non-diagnostic educational notes.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <SiteShell>
      <BlogIndexContent />
    </SiteShell>
  );
}