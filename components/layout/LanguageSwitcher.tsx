"use client";

import { Globe } from "lucide-react";
import type { Locale } from "@/types/clinic";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  locale: Locale;
  onChange: (locale: Locale) => void;
  className?: string;
}

export function LanguageSwitcher({ locale, onChange, className }: LanguageSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn(
        "inline-flex items-center rounded-[0.625rem] border border-line-subtle bg-surface-tint p-0.5",
        className
      )}
    >
      <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
      <button
        type="button"
        onClick={() => onChange("en")}
        aria-pressed={locale === "en"}
        className={cn(
          "rounded-[0.5rem] px-2.5 py-1 text-xs font-semibold transition-colors",
          locale === "en"
            ? "bg-surface-white text-ink-dark shadow-xs"
            : "text-ink-muted hover:text-ink-dark"
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange("hi")}
        aria-pressed={locale === "hi"}
        className={cn(
          "rounded-[0.5rem] px-2.5 py-1 text-xs font-semibold transition-colors",
          locale === "hi"
            ? "bg-surface-white text-ink-dark shadow-xs"
            : "text-ink-muted hover:text-ink-dark"
        )}
      >
        हिं
      </button>
    </div>
  );
}