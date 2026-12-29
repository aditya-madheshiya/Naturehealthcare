import type { ClinicConfig, Locale } from "../types/clinic";

export const SUPPORTED_LOCALES: readonly Locale[] = ["en", "hi"];
export const DEFAULT_LOCALE: Locale = "en";

// Replace all placeholders with verified clinic details after setup approval.
export const CLINIC_CONFIG: ClinicConfig = {
  name: {
    en: "Nature Health Care",
    hi: "नेचर हेल्थ केयर",
  },
  phoneDisplay: "+91-9125603042",
  phoneHref: "tel:",
  whatsappNumber: "9125603042",
  address: {
    en: "[Clinic Address Placeholder]",
    hi: "[क्लिनिक का पता प्लेसहोल्डर]",
  },
  googleMapsEmbedUrl: "",
};