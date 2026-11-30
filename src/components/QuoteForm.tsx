"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/components/LanguageProvider";
import { useCart } from "@/components/CartProvider";
import { isValidCustomAmount } from "@/lib/products";

export function QuoteForm() {
  const { t } = useLanguage();
  const { addCustom } = useCart();
  const router = useRouter();
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const quoteId = String(fd.get("quoteId") || "").trim();
    const amountRaw = String(fd.get("amount") || "").trim();
    const amount = Number(amountRaw);

    if (!name || !email || !quoteId || !amountRaw) {
      setError(t("quote.error"));
      return;
    }

    if (
      name.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ||
      !/^[A-Za-z0-9._-]{4,}$/.test(quoteId) ||
      !/^\d+(\.\d{1,2})?$/.test(amountRaw) ||
      !isValidCustomAmount(amount)
    ) {
      setError(t("quote.invalidData"));
      return;
    }

    window.localStorage.setItem(
      "tecnovaris-quote",
      JSON.stringify({ name, email, quoteId, amount })
    );
    addCustom(amount);
    router.push("/checkout?quote=1");
  }

  return (
    <form className="quote__form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="q_name">{t("quote.name")}</label>
        <input id="q_name" name="name" required autoComplete="name" maxLength={80} />
      </div>
      <div className="field">
        <label htmlFor="q_email">{t("quote.email")}</label>
        <input id="q_email" name="email" type="email" required autoComplete="email" maxLength={120} />
      </div>
      <div className="field">
        <label htmlFor="q_id">{t("quote.quoteId")}</label>
        <input id="q_id" name="quoteId" required placeholder="TV-2026-0001" maxLength={40} />
      </div>
      <div className="field">
        <label htmlFor="q_amount">{t("quote.amount")}</label>
        <input id="q_amount" name="amount" type="number" min="1.01" max="9999999.99" step="0.01" required inputMode="decimal" />
      </div>
      <p className="quote__note"><Icon name="file" size={16} /> {t("quote.note")}</p>
      {error && <p className="form-note form-note--err">{error}</p>}
      <button type="submit" className="btn btn--primary btn--block btn--lg">
        {t("quote.submit")} <Icon name="arrow" size={17} />
      </button>
    </form>
  );
}
