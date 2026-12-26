import { buildPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { PrivacyContent } from "@/components/pages/PrivacyContent";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | [Clinic Name Placeholder]",
  description: "Frontend-only privacy notice: no accounts, no database, and WhatsApp click-to-chat details.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <SiteShell>
      <PrivacyContent />
    </SiteShell>
  );
}