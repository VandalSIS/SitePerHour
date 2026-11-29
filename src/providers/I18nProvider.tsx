"use client";

import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n";
import type { Locale } from "@/lib/i18n/config";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import CookieConsent from "@/components/CookieConsent";

export function I18nProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (i18n.language !== locale) {
      i18n.changeLanguage(locale);
    }
  }, [locale]);

  return (
    <I18nextProvider i18n={i18n}>
      <SmoothScrollProvider>
        {children}
        <CookieConsent />
      </SmoothScrollProvider>
    </I18nextProvider>
  );
}
