export type Locale = "en" | "hi";

export interface ClinicConfig {
  name: { en: string; hi: string };
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string; // Digits only, placeholder until provided
  address: { en: string; hi: string };
  googleMapsEmbedUrl: string;
}