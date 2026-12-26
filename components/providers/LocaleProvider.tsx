"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Locale } from "@/types/clinic";
import { DEFAULT_LOCALE } from "@/lib/constants";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <div lang={locale}>{children}</div>
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return ctx;
}