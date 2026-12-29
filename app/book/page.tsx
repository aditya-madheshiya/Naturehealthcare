import type { Metadata } from "next";
import { PhoneCall, CheckCircle2, ShieldAlert } from "lucide-react";
import { CLINIC_CONFIG } from "@/lib/constants";
import { CONSULTATION_HOURS, DOCTOR_PROFILE } from "@/lib/clinic-data";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { BookingSectionClient } from "@/components/booking/BookingSectionClient";

export const metadata: Metadata = {
  title: "Book Your Appointment | Nature Health Care",
  description:
    "Request a clinic appointment via WhatsApp or call Nature Health Care directly.",
};

export default function BookAppointmentPage() {
  return (
    <SiteShell>
      <section className="clinic-section bg-surface-white">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="WhatsApp Appointment Desk"
            title="Book Your Appointment"
            description="Fill in your basic contact and preferred slot details below. Your request opens in WhatsApp so you can review and send it directly."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <Card className="lg:col-span-7">
              <BookingSectionClient />
            </Card>

            <div className="space-y-6 lg:col-span-5">
              <Card className="border-gold-soft/60 bg-surface-tint">
                <h2 className="text-base font-semibold text-ink-dark">
                  How WhatsApp Booking Works
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-medical" aria-hidden="true" />
                    <span>Enter your name, 10-digit Indian mobile number, date, and slot.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-medical" aria-hidden="true" />
                    <span>WhatsApp opens with a pre-filled request—review and tap Send.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-medical" aria-hidden="true" />
                    <span>Final confirmation is shared separately by the clinic team.</span>
                  </li>
                </ul>
              </Card>

              <Card>
                <h2 className="text-base font-semibold text-ink-dark">
                  Clinic &amp; Physician Details
                </h2>
                <p className="mt-2 text-sm font-medium text-ink-dark">
                  {CLINIC_CONFIG.name.en}
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {DOCTOR_PROFILE.name.en} — {DOCTOR_PROFILE.qualification.en}
                </p>
                <p className="mt-2 text-xs text-ink-muted">{CLINIC_CONFIG.address.en}</p>

                <ul className="mt-4 space-y-1.5 border-t border-line-subtle pt-3 text-xs">
                  {CONSULTATION_HOURS.map((slot) => (
                    <li key={slot.id} className="flex justify-between gap-2">
                      <span className="text-ink-muted">{slot.days.en}</span>
                      <span className="font-medium text-ink-dark">{slot.hours.en}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4">
                  <Button
                    variant="call"
                    size="md"
                    href={CLINIC_CONFIG.phoneHref || "tel:"}
                    className="w-full"
                  >
                    <PhoneCall className="mr-2 h-4 w-4" aria-hidden="true" />
                    Call Now ({CLINIC_CONFIG.phoneDisplay})
                  </Button>
                </div>
              </Card>

              <Card className="bg-surface-white">
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-green-medical" aria-hidden="true" />
                  <div className="text-xs leading-relaxed text-ink-muted">
                    <p className="font-semibold text-ink-dark">Privacy Notice</p>
                    <p className="mt-1">
                      No patient details are saved in this browser, database, or backend API.
                      Please do not share sensitive medical reports or prescriptions in the form.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}