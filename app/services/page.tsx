import { buildPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServicesContent } from "@/components/pages/ServicesContent";

export const metadata = buildPageMetadata({
  title: "Services | [Clinic Name Placeholder]",
  description: "Placeholder directory of clinic services and treatments.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <SiteShell>
      <ServicesContent />
    </SiteShell>
  );
}