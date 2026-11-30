"use client";

import { Icon } from "@/components/Icons";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";

export default function QuotePage() {
  const { t } = useLanguage();
  const steps = [t("quote.step1"), t("quote.step2"), t("quote.step3")];

  return (
    <section className="section page-section quote-page">
      <div className="wrap">
        <Reveal className="page-head">
          <p className="eyebrow">{t("quote.eyebrow")}</p>
          <h1>{t("quote.title")}</h1>
          <p>{t("quote.lead")}</p>
        </Reveal>

        <div className="quote-layout">
          <Reveal className="quote__steps">
            {steps.map((step, i) => (
              <div className="quote__step" key={i}>
                <span>0{i + 1}</span>
                <p>{step}</p>
              </div>
            ))}
            <div className="quote__secure"><Icon name="lock" size={18} /> {t("checkout.secureNote")}</div>
          </Reveal>
          <Reveal><QuoteForm /></Reveal>
        </div>
      </div>
    </section>
  );
}
