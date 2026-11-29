"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useParams } from "next/navigation";

export default function TermsPage() {
  const { t, i18n } = useTranslation();
  const params = useParams();
  const locale = (params?.locale as string) || "en";
  const isRo = i18n.language?.startsWith("ro");
  const isRu = i18n.language?.startsWith("ru");

  const title = isRo
    ? "Termeni și Condiții"
    : isRu
      ? "Условия использования"
      : "Terms & Conditions";
  const back = t("privacy.back");

  const body = isRo
    ? [
        "Folosind siteperhour.com, ești de acord să folosești site-ul doar în scopuri legale și să nu abuzezi de formularul de contact.",
        "Serviciile (site-uri, ads, mentenanță) se acordă pe bază de ofertă / contract separat. Prețurile de pe site sunt orientative.",
        "Conținutul site-ului aparține SitePerHour / Mihail Mihail, cu excepția proiectelor clienților prezentate cu acord.",
        "Pentru întrebări folosește formularul de contact de pe site.",
      ]
    : isRu
      ? [
          "Используя siteperhour.com, вы соглашаетесь использовать сайт законно и не злоупотреблять формой контакта.",
          "Услуги (сайты, реклама, поддержка) оказываются по отдельному предложению / договору. Цены на сайте ориентировочные.",
          "Контент сайта принадлежит SitePerHour / Mihail Mihail, кроме клиентских проектов, показанных с согласия.",
          "Вопросы — только через форму контакта на сайте.",
        ]
      : [
          "By using siteperhour.com you agree to use the site lawfully and not to abuse the contact form.",
          "Services (websites, ads, maintenance) are provided under a separate quote or contract. Prices on the site are indicative.",
          "Site content belongs to SitePerHour / Mihail Mihail, except client projects shown with permission.",
          "For questions, use only the contact form on the website.",
        ];

  return (
    <main className="min-h-screen bg-background text-foreground py-16 px-4">
      <div className="container-custom max-w-3xl mx-auto">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-10"
        >
          <ArrowLeft className="h-4 w-4" />
          {back}
        </Link>
        <h1 className="display-section text-white mb-8">{title}</h1>
        <div className="space-y-5 text-white/85 leading-relaxed">
          {body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </div>
    </main>
  );
}
