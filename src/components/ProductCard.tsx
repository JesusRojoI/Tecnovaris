"use client";

import Link from "next/link";
import { Icon } from "@/components/Icons";
import { useCart } from "@/components/CartProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { CUSTOM_PRODUCT_ID, formatPrice, type Product } from "@/lib/products";

export function ProductCard({
  product,
  featured = false,
}: {
  product: Product;
  featured?: boolean;
}) {
  const { lang, t } = useLanguage();
  const { add } = useCart();

  return (
    <article className={`card ${featured ? "card--feature" : ""}`}>
      <div className="card__cover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.title[lang]} loading="lazy" decoding="async" />
      </div>
      <div className="card__body">
        <div className="card__tier">{product.tier[lang]}</div>
        <h3>{product.title[lang]}</h3>
        {product.description[lang] && <p className="card__desc">{product.description[lang]}</p>}
        <div className="card__price">
          {product.id === CUSTOM_PRODUCT_ID ? (
            <span className="amt">{t("common.customPrice")}</span>
          ) : (
            <>
              <span className="amt">{formatPrice(product.price, lang)}</span>
              <span className="iva">{t("common.vat")}</span>
            </>
          )}
        </div>
        <div className="card__cta">
          <Link href={`/product/${product.slug}`} className="btn btn--dark">
            {t("common.viewDetail")}
          </Link>
          {product.slug !== "mr-personalizado" && (
            <button type="button" className="btn btn--ghost" onClick={() => add(product.id)}>
              <Icon name="plus" size={16} /> {t("common.add")}
            </button>
          )}
        </div>
      </div>
      <span className="card__ix" aria-hidden="true">
        {product.tier[lang].split("·")[0].trim() || "11"}
      </span>
    </article>
  );
}
