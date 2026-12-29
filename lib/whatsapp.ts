import { sanitizeWhatsAppText } from "@/lib/utils";
import type { Locale } from "@/types/clinic";

export interface AppointmentRequestInput {
  patientName: string;
  mobileNumber: string;
  preferredDate: string;
  preferredTime: string;
  consultationType: string;
}

export interface WhatsAppBookingInput {
  phoneDigits: string;
  clinicName: string;
  locale: Locale;
  serviceTitle?: string;
  patientName?: string;
  mobileNumber?: string;
  preferredDate?: string;
  preferredWindow?: string;
  consultationType?: string;
  appointment?: AppointmentRequestInput;
}

export function normalizeWhatsAppNumber(rawPhone: string): string {
  const digits = rawPhone.replace(/[^\d+]/g, "").replace(/^\+/, "").replace(/\D/g, "");
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
}

export function isValidWhatsAppNumber(normalizedPhone: string): boolean {
  return /^91[6-9]\d{9}$/.test(normalizedPhone) || /^\d{10,15}$/.test(normalizedPhone);
}

export function formatAppointmentMessage(
  appointment: AppointmentRequestInput,
  locale: Locale
): string {
  const name = sanitizeWhatsAppText(appointment.patientName);
  const mobile = sanitizeWhatsAppText(appointment.mobileNumber);
  const date = sanitizeWhatsAppText(appointment.preferredDate);
  const time = sanitizeWhatsAppText(appointment.preferredTime);
  const type = sanitizeWhatsAppText(
    appointment.consultationType ||
      (locale === "hi" ? "सामान्य परामर्श" : "General Consultation")
  );

  if (locale === "hi") {
    return [
      "नमस्ते डॉक्टर,",
      "मैं अपॉइंटमेंट के लिए अनुरोध करना चाहता/चाहती हूँ।",
      `रोगी का नाम: ${name}`,
      `मोबाइल नंबर: ${mobile}`,
      `पसंदीदा तारीख: ${date}`,
      `पसंदीदा समय: ${time}`,
      `परामर्श का प्रकार: ${type}`,
      "कृपया पुष्टि करें कि यह अपॉइंटमेंट समय उपलब्ध है या नहीं।",
      "धन्यवाद।",
    ].join("\n");
  }

  return [
    "Hello Doctor,",
    "I would like to request an appointment.",
    `Patient Name: ${name}`,
    `Mobile Number: ${mobile}`,
    `Preferred Date: ${date}`,
    `Preferred Time: ${time}`,
    `Consultation Type: ${type}`,
    "Please confirm whether this appointment time is available.",
    "Thank you.",
  ].join("\n");
}

export function buildWhatsAppAppointmentUrl({
  phoneDigits,
  clinicName,
  locale,
  serviceTitle,
  patientName,
  mobileNumber,
  preferredDate,
  preferredWindow,
  consultationType,
  appointment,
}: WhatsAppBookingInput): string {
  const normalizedPhone = normalizeWhatsAppNumber(phoneDigits);
  const hasFullAppointment = Boolean(appointment);

  const lines = hasFullAppointment
    ? [formatAppointmentMessage(appointment!, locale)]
    : locale === "hi"
      ? [
          `नमस्ते ${sanitizeWhatsAppText(clinicName)}, मैं अपॉइंटमेंट का अनुरोध करना चाहता/चाहती हूँ।`,
          patientName ? `नाम: ${sanitizeWhatsAppText(patientName)}` : null,
          mobileNumber ? `मोबाइल नंबर: ${sanitizeWhatsAppText(mobileNumber)}` : null,
          preferredDate ? `पसंदीदा तारीख: ${sanitizeWhatsAppText(preferredDate)}` : null,
          preferredWindow ? `पसंदीदा समय: ${sanitizeWhatsAppText(preferredWindow)}` : null,
          consultationType ? `परामर्श का प्रकार: ${sanitizeWhatsAppText(consultationType)}` : null,
          serviceTitle ? `सेवा: ${sanitizeWhatsAppText(serviceTitle)}` : null,
        ]
      : [
          `Hello ${sanitizeWhatsAppText(clinicName)}, I would like to request an appointment.`,
          patientName ? `Name: ${sanitizeWhatsAppText(patientName)}` : null,
          mobileNumber ? `Mobile Number: ${sanitizeWhatsAppText(mobileNumber)}` : null,
          preferredDate ? `Preferred Date: ${sanitizeWhatsAppText(preferredDate)}` : null,
          preferredWindow ? `Preferred time: ${sanitizeWhatsAppText(preferredWindow)}` : null,
          consultationType ? `Consultation Type: ${sanitizeWhatsAppText(consultationType)}` : null,
          serviceTitle ? `Service: ${sanitizeWhatsAppText(serviceTitle)}` : null,
        ];

  const message = lines.filter(Boolean).join("\n");

  if (!normalizedPhone || !isValidWhatsAppNumber(normalizedPhone)) {
    return "#";
  }

  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}