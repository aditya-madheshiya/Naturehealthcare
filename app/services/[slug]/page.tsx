import { notFound } from "next/navigation";
import { SERVICES_DATA, getServiceBySlug } from "@/lib/clinic-data";
import { buildPageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServiceDetailContent } from "@/components/pages/ServiceDetailContent";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found | [Clinic Name Placeholder]",
      description: "Requested clinic service could not be found.",
      path: `/services/${slug}`,
    });
  }
  return buildPageMetadata({
    title: `${service.title.en} | [Clinic Name Placeholder]`,
    description: service.summary.en,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  return (
    <SiteShell>
      <ServiceDetailContent service={service} />
    </SiteShell>
  );
}