"use client";

import { useState } from "react";
import type { Locale } from "@/types/clinic";
import { DEFAULT_LOCALE } from "@/lib/constants";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PersistentContactBar } from "@/components/layout/PersistentContactBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { DoctorProfileSection } from "@/components/sections/DoctorProfileSection";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { BlogPreviewSection } from "@/components/sections/BlogPreviewSection";
import { MapLocationSection } from "@/components/sections/MapLocationSection";

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  return (
    <div lang={locale} className="min-h-dvh overflow-x-clip bg-surface-white text-ink-dark">
      <Header locale={locale} onLocaleChange={setLocale} />
      <main>
        <HeroSection locale={locale} />
        <DoctorProfileSection locale={locale} />
        <ServicesGrid locale={locale} />
        <WhyChooseUs locale={locale} />
        <ReviewsSection locale={locale} />
        <BlogPreviewSection locale={locale} />
        <MapLocationSection locale={locale} />
      </main>
      <Footer locale={locale} />
      <PersistentContactBar locale={locale} />
    </div>
  );
}