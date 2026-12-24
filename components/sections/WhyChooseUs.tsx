import { CalendarClock, HeartHandshake, MapPin, UserCheck } from "lucide-react";
import { ADVANTAGES_DATA } from "@/lib/clinic-data";
import type { Locale } from "@/types/clinic";
import type { AdvantageItem } from "@/types/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

interface WhyChooseUsProps {
  locale: Locale;
}

function AdvantageIcon({ name }: { name: AdvantageItem["iconName"] }) {
  const icons = {
    heartHandshake: HeartHandshake,
    calendarClock: CalendarClock,
    userCheck: UserCheck,
    mapPin: MapPin,
  };
  const Icon = icons[name];
  return <Icon className="h-5 w-5 text-green-medical" aria-hidden="true" />;
}

export function WhyChooseUs({ locale }: WhyChooseUsProps) {
  return (
    <section className="clinic-section bg-surface-tint">
      <Container>
        <SectionHeading
          eyebrow={locale === "hi" ? "हमारी विशेषताएं" : "Clinic Standards"}
          title={locale === "hi" ? "हमारा क्लिनिक क्यों चुनें" : "Why Choose Our Clinic"}
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES_DATA.map((item) => (
            <Card key={item.id}>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-[0.625rem] bg-surface-tint border border-gold-soft/60">
                <AdvantageIcon name={item.iconName} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-ink-dark">
                {item.title[locale]}
              </h3>
              <p className="mt-2 text-sm text-ink-muted">{item.description[locale]}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}