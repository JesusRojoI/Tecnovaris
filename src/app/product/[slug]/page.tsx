"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { useCart } from "@/components/CartProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { CUSTOM_PRODUCT_ID, formatPrice, getProduct, products } from "@/lib/products";

export default function ProductPage() {
  const params = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = getProduct(String(params?.slug || ""));

  if (!product) {
    return (
      <section className="section page-section">
        <div className="wrap">
          <h1>404</h1>
          <Link href="/shop" className="btn btn--primary">{t("cart.back")}</Link>
        </div>
      </section>
    );
  }

  const related = products.filter((p) => p.id !== product.id).slice(-4);
  const isCustom = product.id === CUSTOM_PRODUCT_ID;

  function onAdd() {
    add(product!.id, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <section className="section page-section product-page">
      <div className="wrap">
        <div className="crumbs">
          <Link href="/">{t("nav.home")}</Link>
          <span>/</span>
          <Link href="/shop">{t("nav.services")}</Link>
          <span>/</span>
          <span>{product.title[lang]}</span>
        </div>

        <Reveal className="product">
          <div className="product__media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.image} alt={product.title[lang]} />
          </div>
          <div className="product__info">
            <div className="card__tier">{product.tier[lang]}</div>
            <h1>{product.title[lang]}</h1>
            <div className="product__price">
              {isCustom ? (
                <>{t("common.customPrice")} <span>{t("product.customNote")}</span></>
              ) : (
                <>{formatPrice(product.price, lang)} <span>{t("common.vat")}</span></>
              )}
            </div>
            {product.description[lang] && <p className="product__desc">{product.description[lang]}</p>}
            {product.result[lang] && (
              <p className="product__result"><strong>{t("product.resultLabel")}:</strong> {product.result[lang]}</p>
            )}
            <div className="product__buy">
              {isCustom ? (
                <Link href="/personalizado" className="btn btn--primary btn--lg">
                  {t("product.customCta")} <Icon name="arrow" size={17} />
                </Link>
              ) : (
                <>
                  <div className="qty-control">
                    <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="-">
                      <Icon name="minus" size={16} />
                    </button>
                    <span>{qty}</span>
                    <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="+">
                      <Icon name="plus" size={16} />
                    </button>
                  </div>
                  <button type="button" className="btn btn--primary btn--lg" onClick={onAdd}>
                    <Icon name="cart" size={18} /> {added ? t("common.added") : t("product.addToCart")}
                  </button>
                </>
              )}
            </div>
            <div className="product__meta">
              {t("product.category")}
            </div>
          </div>
        </Reveal>

        <Reveal className="product__details">
          <h2>{t("product.descriptionTab")}</h2>
          {product.description[lang] && <p>{product.description[lang]}</p>}
          {product.deliverables[lang].length > 0 && (
            <>
              <h3>{t("product.deliverables")}</h3>
              <ul className="split__list">
                {product.deliverables[lang].map((d, i) => (
                  <li key={i}><Icon name="check" size={17} /> {d}</li>
                ))}
              </ul>
            </>
          )}
          {product.result[lang] && (
            <>
              <h3>{t("product.resultLabel")}</h3>
              <p>{product.result[lang]}</p>
            </>
          )}
        </Reveal>

        <section className="related">
          <h2>{t("product.related")}</h2>
          <div className="cards cards--related">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      </div>
    </section>
  );
}
