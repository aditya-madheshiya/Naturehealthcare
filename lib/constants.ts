import type { ClinicConfig, Locale } from "../types/clinic";

export const SUPPORTED_LOCALES: readonly Locale[] = ["en", "hi"];
export const DEFAULT_LOCALE: Locale = "en";

// Replace all placeholders with verified clinic details after setup approval.
export const CLINIC_CONFIG: ClinicConfig = {
  name: {
    en: "[Clinic Name Placeholder]",
    hi: "[क्लिनिक का नाम प्लेसहोल्डर]",
  },
  phoneDisplay: "[+91-00000-00000]",
  phoneHref: "tel:",
  whatsappNumber: "",
  address: {
    en: "[Clinic Address Placeholder]",
    hi: "[क्लिनिक का पता प्लेसहोल्डर]",
  },
  googleMapsEmbedUrl: "",
};