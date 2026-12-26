import { buildPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { ContactContent } from "@/components/pages/ContactContent";

export const metadata = buildPageMetadata({
  title: "Contact | [Clinic Name Placeholder]",
  description: "Clinic contact placeholders, consultation hours, and Google Maps embed slot.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <SiteShell>
      <ContactContent />
    </SiteShell>
  );
}