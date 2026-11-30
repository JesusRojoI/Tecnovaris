"use client";

import { useState } from "react";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/components/LanguageProvider";
import { formatPrice, products } from "@/lib/products";

export function Recommender() {
  const { t, lang } = useLanguage();
  const [level, setLevel] = useState(0);
  const product = products[level] ?? products[0];

  return (
    <div className="reco">
      <div className="reco__intro">
        <p className="eyebrow">{t("reco.eyebrow")}</p>
        <h2>{t("reco.title")}</h2>
        <p className="reco__lead">{t("reco.lead")}</p>
        <ul className="reco__bullets">
          <li><Icon name="check" size={18} /> {t("reco.bullet1")}</li>
          <li><Icon name="check" size={18} /> {t("reco.bullet2")}</li>
        </ul>
      </div>

      <div className="reco__panel">
        <div className="reco__label">
          <span>{t("reco.level")}</span>
          <b>{product.tier[lang]}</b>
        </div>
        <input
          type="range"
          min={0}
          max={products.length - 1}
          value={level}
          step={1}
          onChange={(e) => setLevel(Number(e.target.value))}
          className="slider"
          aria-label={t("reco.level")}
        />
        <div className="reco__scale">
          <span>{t("reco.basic")}</span>
          <span>{t("reco.enterprise")}</span>
        </div>
        <div className="reco__out">
          <div className="k">{t("reco.recommended")}</div>
          <div className="name">{product.title[lang]}</div>
          <div className="price">{formatPrice(product.price, lang)} {t("common.vat")}</div>
          <a href={`/product/${product.slug}`} className="btn btn--primary btn--block">
            {t("reco.view")} <Icon name="arrow" size={17} />
          </a>
        </div>
      </div>
    </div>
  );
}
