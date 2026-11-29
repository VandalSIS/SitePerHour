"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useParams } from "next/navigation";

export default function PrivacyPolicyPage() {
  const { t } = useTranslation();
  const params = useParams();
  const locale = (params?.locale as string) || "en";

  const sections = [
    "s1",
    "s2",
    "s3",
    "s4",
    "s5",
    "s6",
    "s7",
  ] as const;

  return (
    <main className="min-h-screen bg-background text-foreground py-16 px-4">
      <div className="container-custom max-w-3xl mx-auto">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-10"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("privacy.back")}
        </Link>

        <h1 className="display-section text-white mb-3">{t("privacy.title")}</h1>
        <p className="text-sm text-muted-foreground mb-10">{t("privacy.updated")}</p>

        <div className="space-y-8 text-white/85">
          {sections.map((key) => (
            <section key={key}>
              <h2 className="text-xl font-heading font-semibold text-white mb-3">
                {t(`privacy.${key}Title`)}
              </h2>
              <p className="leading-relaxed">{t(`privacy.${key}Body`)}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
