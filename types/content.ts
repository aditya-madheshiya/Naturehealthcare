import type { Locale } from "@/types/clinic";

export type BilingualText = Record<Locale, string>;

export interface NavItem {
  key: "home" | "about" | "services" | "reviews" | "blog" | "contact";
  href: string;
  label: BilingualText;
}

export interface DoctorProfileData {
  name: BilingualText;
  qualification: BilingualText;
  specialization: BilingualText;
  experience: BilingualText;
  summary: BilingualText;
  photoAlt: BilingualText;
  expertise: readonly BilingualText[];
  consultationNote: BilingualText;
}

export interface ClinicServiceItem {
  id: string;
  slug: string;
  title: BilingualText;
  summary: BilingualText;
  detailedDescription: BilingualText;
  preparationNotes: readonly BilingualText[];
  iconName: "stethoscope" | "heartPulse" | "clipboardCheck" | "shieldCheck";
}

export interface AdvantageItem {
  id: string;
  title: BilingualText;
  description: BilingualText;
  iconName: "heartHandshake" | "calendarClock" | "userCheck" | "mapPin";
}

export interface PlaceholderReviewItem {
  id: string;
  patientDisplay: BilingualText;
  quote: BilingualText;
  isPlaceholder: true;
}

export interface BlogPreviewItem {
  id: string;
  slug: string;
  title: BilingualText;
  excerpt: BilingualText;
  dateLabel: BilingualText;
  imageAlt: BilingualText;
  attribution: BilingualText;
  bodyParagraphs: readonly BilingualText[];
  isPlaceholder: true;
}

export interface ConsultationSlotItem {
  id: string;
  days: BilingualText;
  hours: BilingualText;
}

export interface PrivacySectionItem {
  id: string;
  heading: BilingualText;
  body: BilingualText;
}