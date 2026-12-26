"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PersistentContactBar } from "@/components/layout/PersistentContactBar";

interface SiteShellProps {
  children: ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const { locale, setLocale } = useLocale();

  return (
    <div className="min-h-dvh overflow-x-clip bg-surface-white text-ink-dark">
      <Header locale={locale} onLocaleChange={setLocale} />
      <main>{children}</main>
      <Footer locale={locale} />
      <PersistentContactBar locale={locale} />
    </div>
  );
}