"use client";

import Link from "next/link";
import { Icon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";

export default function SuccessPage() {
  const { t } = useLanguage();

  return (
    <section className="section page-section">
      <div className="wrap">
        <Reveal className="pay-result pay-result--ok">
          <span className="pay-result__icon"><Icon name="check" size={34} /></span>
          <h1>{t("success.title")}</h1>
          <p>{t("success.lead")}</p>
          <Link href="/" className="btn btn--primary">{t("success.back")}</Link>
        </Reveal>
      </div>
    </section>
  );
}
