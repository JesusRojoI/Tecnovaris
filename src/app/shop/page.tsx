"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import { products } from "@/lib/products";

export default function ShopPage() {
  const { t } = useLanguage();
  const [sort, setSort] = useState("default");

  const sorted = useMemo(() => {
    const list = [...products];
    if (sort === "popularity") return list.reverse();
    if (sort === "newest") return list.reverse();
    if (sort === "priceLow") return list.sort((a, b) => a.price - b.price);
    if (sort === "priceHigh") return list.sort((a, b) => b.price - a.price);
    return list;
  }, [sort]);

  return (
    <section className="section page-section">
      <div className="wrap">
        <Reveal className="page-head">
          <h1>{t("shop.title")}</h1>
          <p>{t("shop.lead")}</p>
        </Reveal>

        <div className="shop-toolbar">
          <span>{t("shop.showing", { count: products.length })}</span>
          <label>
            <span>{t("shop.sortLabel")}</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="default">{t("shop.sortDefault")}</option>
              <option value="popularity">{t("shop.sortPopularity")}</option>
              <option value="newest">{t("shop.sortNewest")}</option>
              <option value="priceLow">{t("shop.sortPriceLow")}</option>
              <option value="priceHigh">{t("shop.sortPriceHigh")}</option>
            </select>
          </label>
        </div>

        <div className="cards cards--shop">
          {sorted.map((product, i) => (
            <Reveal key={product.id} delay={(i % 3) * 50}>
              <ProductCard product={product} featured={product.featured} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
