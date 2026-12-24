import { sanitizeWhatsAppText } from "@/lib/utils";
import type { Locale } from "@/types/clinic";

interface WhatsAppBookingInput {
  phoneDigits: string;
  clinicName: string;
  locale: Locale;
  serviceTitle?: string;
  patientName?: string;
  preferredWindow?: string;
}

export function buildWhatsAppAppointmentUrl({
  phoneDigits,
  clinicName,
  locale,
  serviceTitle,
  patientName,
  preferredWindow,
}: WhatsAppBookingInput): string {
  const cleanNumber = phoneDigits.replace(/\D/g, "");
  const lines =
    locale === "hi"
      ? [
          `नमस्ते ${sanitizeWhatsAppText(clinicName)}, मैं अपॉइंटमेंट का अनुरोध करना चाहता/चाहती हूँ।`,
          patientName ? `नाम: ${sanitizeWhatsAppText(patientName)}` : null,
          serviceTitle ? `सेवा: ${sanitizeWhatsAppText(serviceTitle)}` : null,
          preferredWindow ? `पसंदीदा समय: ${sanitizeWhatsAppText(preferredWindow)}` : null,
        ]
      : [
          `Hello ${sanitizeWhatsAppText(clinicName)}, I would like to request an appointment.`,
          patientName ? `Name: ${sanitizeWhatsAppText(patientName)}` : null,
          serviceTitle ? `Service: ${sanitizeWhatsAppText(serviceTitle)}` : null,
          preferredWindow ? `Preferred time: ${sanitizeWhatsAppText(preferredWindow)}` : null,
        ];

  const message = lines.filter(Boolean).join("\n");
  if (!cleanNumber) {
    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  }
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}