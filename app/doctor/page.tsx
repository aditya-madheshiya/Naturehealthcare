import { buildPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { DoctorContent } from "@/components/pages/DoctorContent";

export const metadata = buildPageMetadata({
  title: "Doctor Profile | [Clinic Name Placeholder]",
  description: "Placeholder doctor introduction, qualifications, expertise, and consultation details.",
  path: "/doctor",
});

export default function DoctorPage() {
  return (
    <SiteShell>
      <DoctorContent />
    </SiteShell>
  );
}