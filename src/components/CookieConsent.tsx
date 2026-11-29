"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { usePathname } from "next/navigation";

export type CookieConsentValue = "all" | "essential";

export const COOKIE_CONSENT_KEY = "sph_cookie_consent";

export function getCookieConsent(): CookieConsentValue | null {
  if (typeof window === "undefined") return null;
  const v = localStorage.getItem(COOKIE_CONSENT_KEY);
  if (v === "all" || v === "essential") return v;
  return null;
}

export function CookieConsent() {
  const { t } = useTranslation();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  const locale = pathname?.split("/")[1] || "en";
  const privacyHref = `/${locale}/privacy-policy`;

  useEffect(() => {
    setVisible(getCookieConsent() === null);
  }, []);

  const save = (value: CookieConsentValue) => {
    localStorage.setItem(COOKIE_CONSENT_KEY, value);
    window.dispatchEvent(
      new CustomEvent("sph-cookie-consent", { detail: value })
    );
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
      className="fixed bottom-0 inset-x-0 z-[100] p-4 sm:p-5 pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#0b1220]/95 backdrop-blur-md shadow-[0_-8px_40px_rgba(0,0,0,0.45)] px-5 py-4 sm:px-6 sm:py-5">
        <h2
          id="cookie-title"
          className="text-sm font-semibold text-white mb-1.5"
        >
          {t("cookies.title")}
        </h2>
        <p id="cookie-desc" className="text-sm text-white/70 leading-relaxed mb-4">
          {t("cookies.body")}{" "}
          <Link
            href={privacyHref}
            className="text-primary underline underline-offset-2 hover:text-primary/80"
          >
            {t("cookies.privacyLink")}
          </Link>
          .
        </p>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 sm:justify-end">
          <button
            type="button"
            onClick={() => save("essential")}
            className="rounded-full border border-white/15 px-4 py-2.5 text-sm font-medium text-white/90 hover:bg-white/5 transition-colors"
          >
            {t("cookies.essential")}
          </button>
          <button
            type="button"
            onClick={() => save("all")}
            className="rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
          >
            {t("cookies.acceptAll")}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CookieConsent;
