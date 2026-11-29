"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import {
  COOKIE_CONSENT_KEY,
  getCookieConsent,
  type CookieConsentValue,
} from "@/components/CookieConsent";

const Analytics = dynamic(
  () => import("@vercel/analytics/react").then((m) => m.Analytics),
  { ssr: false }
);

/** Load Vercel Analytics only after GDPR opt-in (Accept all). */
export default function DeferredAnalytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const apply = (v: CookieConsentValue | null) => {
      setAllowed(v === "all");
    };

    apply(getCookieConsent());

    const onStorage = (e: StorageEvent) => {
      if (e.key === COOKIE_CONSENT_KEY) {
        apply(getCookieConsent());
      }
    };

    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<CookieConsentValue>).detail;
      apply(detail ?? getCookieConsent());
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener("sph-cookie-consent", onCustom);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("sph-cookie-consent", onCustom);
    };
  }, []);

  if (!allowed) return null;
  return <Analytics />;
}
