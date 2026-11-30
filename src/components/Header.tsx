"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { useCart } from "@/components/CartProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE } from "@/lib/site";
import type { Lang } from "@/lib/i18n";

export function Header() {
  const { t, lang, setLang } = useLanguage();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const changeLang = (next: Lang) => {
    setLang(next);
    setLangOpen(false);
  };

  const nav = [
    { href: "/", label: t("nav.home") },
    { href: "/shop", label: t("nav.services") },
    { href: "/#proceso", label: t("nav.process") },
    { href: "/#confianza", label: t("nav.trust") },
    { href: "/#contacto", label: t("nav.contact") },
  ];

  return (
    <header className="site-header">
      <div className="utility">
        <div className="wrap utility__inner">
          <a href={SITE.phoneHref}>
            <Icon name="phone" size={15} /> {SITE.phone}
          </a>
          <span className="utility__sep" aria-hidden="true">
            ·
          </span>
          <a href={`mailto:${SITE.email}`}>
            <Icon name="mail" size={15} /> {SITE.email}
          </a>
        </div>
      </div>

      <div className="masthead">
        <div className="wrap masthead__inner">
          <Link href="/" className="brand" aria-label={`${SITE.name} — ${t("nav.home")}`}>
            <Logo className="brand__logo" />
          </Link>

          <nav className="mainnav" aria-label="Principal">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-cta">
            <div className="lang-switch" ref={langRef} aria-label={t("nav.language")}>
              <button
                type="button"
                className="lang-switch__current"
                onClick={() => setLangOpen((v) => !v)}
                aria-expanded={langOpen}
              >
                <span aria-hidden="true">{lang === "es" ? "🇲🇽" : "🇺🇸"}</span>
                <span>{lang.toUpperCase()}</span>
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {langOpen && (
                <div className="lang-switch__menu">
                  <button type="button" onClick={() => changeLang("es")} className={lang === "es" ? "is-on" : ""}>
                    <span aria-hidden="true">🇲🇽</span> ES
                  </button>
                  <button type="button" onClick={() => changeLang("en")} className={lang === "en" ? "is-on" : ""}>
                    <span aria-hidden="true">🇺🇸</span> EN
                  </button>
                </div>
              )}
            </div>

            <Link href="/cart" className="cart-link" aria-label={t("nav.cart")}>
              <Icon name="cart" size={21} />
              {count > 0 && <span className="cart-link__count">{count}</span>}
            </Link>

            <Link href="/shop" className="btn btn--primary header-cta__btn">
              {t("nav.viewCatalog")}
            </Link>

            <button
              type="button"
              className="navtoggle"
              aria-label={t("nav.menu")}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <Icon name={menuOpen ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobilenav" aria-label="Móvil">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/cart" onClick={() => setMenuOpen(false)}>
              {t("nav.cart")} ({count})
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
