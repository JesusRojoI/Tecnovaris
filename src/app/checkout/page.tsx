"use client";

import { CheckoutForm } from "@/components/CheckoutForm";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";

export default function CheckoutPage() {
  const { t } = useLanguage();

  return (
    <section className="section page-section">
      <div className="wrap">
        <Reveal className="page-head">
          <p className="eyebrow">{t("nav.cart")}</p>
          <h1>{t("checkout.title")}</h1>
          <p>{t("checkout.lead")}</p>
        </Reveal>
        <CheckoutForm />
      </div>
    </section>
  );
}
