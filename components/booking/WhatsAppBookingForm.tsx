"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Calendar, Clock, ExternalLink, Phone, ShieldCheck, User } from "lucide-react";
import { CLINIC_CONFIG } from "@/lib/constants";
import { CONSULTATION_TYPES } from "@/lib/clinic-data";
import {
  buildWhatsAppAppointmentUrl,
  isValidWhatsAppNumber,
  normalizeWhatsAppNumber,
} from "@/lib/whatsapp";
import type { Locale } from "@/types/clinic";
import { Button } from "@/components/ui/Button";

interface WhatsAppBookingFormProps {
  locale: Locale;
  compact?: boolean;
  onAfterOpen?: () => void;
}

interface FormErrors {
  patientName?: string;
  mobileNumber?: string;
  preferredDate?: string;
  preferredTime?: string;
  config?: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isValidIndianMobile(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits);
  if (digits.length === 12 && digits.startsWith("91")) return /^91[6-9]\d{9}$/.test(digits);
  return false;
}

export function WhatsAppBookingForm({
  locale,
  compact = false,
  onAfterOpen,
}: WhatsAppBookingFormProps) {
  const todayIso = useMemo(() => getTodayIsoDate(), []);

  const [patientName, setPatientName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [preferredDate, setPreferredDate] = useState(todayIso);
  const [preferredTime, setPreferredTime] = useState("");
  const [consultationType, setConsultationType] = useState<string>(
  CONSULTATION_TYPES[0]?.label[locale] ?? "General Consultation"
);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [isOpening, setIsOpening] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!patientName.trim() || patientName.trim().length < 2) {
      nextErrors.patientName =
        locale === "hi"
          ? "कृपया रोगी का पूरा नाम दर्ज करें।"
          : "Please enter the patient's full name.";
    }

    if (!isValidIndianMobile(mobileNumber)) {
      nextErrors.mobileNumber =
        locale === "hi"
          ? "कृपया मान्य 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।"
          : "Please enter a valid 10-digit Indian mobile number.";
    }

    if (!preferredDate) {
      nextErrors.preferredDate =
        locale === "hi"
          ? "कृपया अपॉइंटमेंट की तारीख चुनें।"
          : "Please select a preferred appointment date.";
    } else if (preferredDate < todayIso) {
      nextErrors.preferredDate =
        locale === "hi"
          ? "बीती हुई तारीख नहीं चुनी जा सकती।"
          : "Past dates cannot be selected.";
    }

    if (!preferredTime.trim()) {
      nextErrors.preferredTime =
        locale === "hi"
          ? "कृपया पसंदीदा समय चुनें।"
          : "Please select a preferred appointment time.";
    }

    const normalizedClinicPhone = normalizeWhatsAppNumber(CLINIC_CONFIG.whatsappNumber);
    if (!isValidWhatsAppNumber(normalizedClinicPhone)) {
      nextErrors.config =
        locale === "hi"
          ? "क्लिनिक का WhatsApp नंबर कॉन्फ़िगर नहीं है। कृपया कॉल करें।"
          : "Clinic WhatsApp number is not configured. Please use Call Now.";
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setPreparedUrl(null);
      return;
    }

    const url = buildWhatsAppAppointmentUrl({
      phoneDigits: CLINIC_CONFIG.whatsappNumber,
      clinicName: CLINIC_CONFIG.name[locale],
      locale,
      appointment: {
        patientName: patientName.trim(),
        mobileNumber: mobileNumber.trim(),
        preferredDate,
        preferredTime: preferredTime.trim(),
        consultationType,
      },
    });

    if (url === "#") {
      setErrors({
        config:
          locale === "hi"
            ? "WhatsApp लिंक तैयार नहीं हो सका।"
            : "Unable to generate WhatsApp link.",
      });
      return;
    }

    setIsOpening(true);
    setPreparedUrl(url);

    const popup = window.open(url, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.assign(url);
    }

    setIsOpening(false);
    onAfterOpen?.();
  };

  const timeSlots = [
    "09:30 AM",
    "10:30 AM",
    "11:30 AM",
    "01:00 PM",
    "04:30 PM",
    "05:30 PM",
    "06:30 PM",
    "07:30 PM",
  ];

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {errors.config && (
        <div
          role="alert"
          className="rounded-[0.625rem] border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
        >
          {errors.config}
        </div>
      )}

      <div>
        <label
          htmlFor="patient-name"
          className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-dark"
        >
          <User className="h-4 w-4 text-green-medical" aria-hidden="true" />
          <span>{locale === "hi" ? "रोगी का पूरा नाम *" : "Patient Full Name *"}</span>
        </label>
        <input
          id="patient-name"
          name="patientName"
          type="text"
          autoComplete="name"
          required
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          placeholder={locale === "hi" ? "उदा. राजेश शर्मा" : "e.g. Rajesh Sharma"}
          aria-invalid={Boolean(errors.patientName)}
          aria-describedby={errors.patientName ? "patient-name-error" : undefined}
          className="w-full rounded-[0.625rem] border border-line-subtle bg-surface-white px-3.5 py-2.5 text-sm text-ink-dark outline-none transition focus:border-green-medical focus:ring-2 focus:ring-green-soft"
        />
        {errors.patientName && (
          <p id="patient-name-error" className="mt-1 text-xs text-red-700">
            {errors.patientName}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="patient-mobile"
          className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-dark"
        >
          <Phone className="h-4 w-4 text-green-medical" aria-hidden="true" />
          <span>{locale === "hi" ? "मोबाइल नंबर *" : "Mobile Number *"}</span>
        </label>
        <input
          id="patient-mobile"
          name="mobileNumber"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          required
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.target.value)}
          placeholder={locale === "hi" ? "10 अंकों का नंबर (उदा. 9876543210)" : "10-digit mobile (e.g. 9876543210)"}
          aria-invalid={Boolean(errors.mobileNumber)}
          aria-describedby={errors.mobileNumber ? "patient-mobile-error" : undefined}
          className="w-full rounded-[0.625rem] border border-line-subtle bg-surface-white px-3.5 py-2.5 text-sm text-ink-dark tabular-nums outline-none transition focus:border-green-medical focus:ring-2 focus:ring-green-soft"
        />
        {errors.mobileNumber && (
          <p id="patient-mobile-error" className="mt-1 text-xs text-red-700">
            {errors.mobileNumber}
          </p>
        )}
      </div>

      <div className={compact ? "grid gap-4" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label
            htmlFor="preferred-date"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-dark"
          >
            <Calendar className="h-4 w-4 text-green-medical" aria-hidden="true" />
            <span>{locale === "hi" ? "पसंदीदा तारीख *" : "Preferred Date *"}</span>
          </label>
          <input
            id="preferred-date"
            name="preferredDate"
            type="date"
            min={todayIso}
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? "preferred-date-error" : undefined}
            className="w-full rounded-[0.625rem] border border-line-subtle bg-surface-white px-3.5 py-2.5 text-sm text-ink-dark outline-none transition focus:border-green-medical focus:ring-2 focus:ring-green-soft"
          />
          {errors.preferredDate && (
            <p id="preferred-date-error" className="mt-1 text-xs text-red-700">
              {errors.preferredDate}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="preferred-time"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-dark"
          >
            <Clock className="h-4 w-4 text-green-medical" aria-hidden="true" />
            <span>{locale === "hi" ? "पसंदीदा समय *" : "Preferred Time *"}</span>
          </label>
          <select
            id="preferred-time"
            name="preferredTime"
            required
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            aria-invalid={Boolean(errors.preferredTime)}
            aria-describedby={errors.preferredTime ? "preferred-time-error" : undefined}
            className="w-full rounded-[0.625rem] border border-line-subtle bg-surface-white px-3.5 py-2.5 text-sm text-ink-dark outline-none transition focus:border-green-medical focus:ring-2 focus:ring-green-soft"
          >
            <option value="">
              {locale === "hi" ? "समय चुनें" : "Select a time slot"}
            </option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p id="preferred-time-error" className="mt-1 text-xs text-red-700">
              {errors.preferredTime}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="consultation-type"
          className="mb-1.5 block text-sm font-medium text-ink-dark"
        >
          {locale === "hi" ? "परामर्श का प्रकार" : "Consultation Type"}
        </label>
        <select
          id="consultation-type"
          name="consultationType"
          value={consultationType}
          onChange={(e) => setConsultationType(e.target.value)}
          className="w-full rounded-[0.625rem] border border-line-subtle bg-surface-white px-3.5 py-2.5 text-sm text-ink-dark outline-none transition focus:border-green-medical focus:ring-2 focus:ring-green-soft"
        >
          {CONSULTATION_TYPES.map((item) => {
            const label = item.label[locale];
            return (
              <option key={item.id} value={label}>
                {label}
              </option>
            );
          })}
        </select>
      </div>

      <div className="rounded-[0.75rem] border border-green-medical/25 bg-green-soft/60 p-3.5 text-xs leading-relaxed text-ink-dark">
        <div className="flex items-start gap-2">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-medical" aria-hidden="true" />
          <p>
            {locale === "hi"
              ? "आपका अपॉइंटमेंट अनुरोध WhatsApp के माध्यम से क्लिनिक को भेजा जाएगा। क्लिनिक आपके अपॉइंटमेंट की अलग से पुष्टि करेगा।"
              : "Your appointment request will be sent to the clinic through WhatsApp. The clinic will confirm your appointment separately."}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
        <Button type="submit" variant="whatsapp" size="lg" className="w-full" disabled={isOpening}>
          {isOpening
            ? locale === "hi"
              ? "WhatsApp खुल रहा है..."
              : "Opening WhatsApp..."
            : locale === "hi"
              ? "WhatsApp पर अनुरोध भेजें"
              : "Continue to WhatsApp"}
        </Button>
      </div>

      {preparedUrl && (
        <div className="rounded-[0.625rem] border border-line-subtle bg-surface-tint p-3 text-xs text-ink-muted">
          <p className="font-medium text-ink-dark">
            {locale === "hi"
              ? "संदेश तैयार है — WhatsApp में जांचकर स्वयं भेजें।"
              : "Message ready — review and manually send it in WhatsApp."}
          </p>
          <a
            href={preparedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 inline-flex items-center gap-1 font-medium text-green-medical hover:underline"
          >
            <span>{locale === "hi" ? "WhatsApp दोबारा खोलें" : "Open WhatsApp again"}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </form>
  );
}