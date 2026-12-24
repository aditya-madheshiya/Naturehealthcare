import { ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface MedicalDisclaimerProps {
  title: string;
  body: string;
  className?: string;
}

export function MedicalDisclaimer({
  title,
  body,
  className,
}: MedicalDisclaimerProps) {
  return (
    <aside
      aria-label={title}
      className={cn(
        "flex items-start gap-3 rounded-[0.875rem] border border-gold-soft/60 bg-surface-tint px-4 py-3.5 text-sm text-ink-muted",
        className
      )}
    >
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-green-medical" aria-hidden="true" />
      <div>
        <p className="font-semibold text-ink-dark">{title}</p>
        <p className="mt-0.5 leading-relaxed">{body}</p>
      </div>
    </aside>
  );
}