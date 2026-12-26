import type { Metadata } from "next";
import { CLINIC_CONFIG } from "@/lib/constants";

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
}

export function buildPageMetadata({ title, description, path }: PageSeoInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title,
      description,
      url: normalizedPath,
      siteName: CLINIC_CONFIG.name.en,
      type: "website",
    },
  };
}