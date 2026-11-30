"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE } from "@/lib/site";

function PayBadge({ src, label }: { src: string; label: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <span className="pay-badge-wrap">
      <span className={`pay-badge pay-badge--text ${loaded ? "is-hidden" : ""}`}>{label}</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={label}
        className={`pay-badge ${loaded ? "" : "is-hidden"}`}
        onLoad={() => setLoaded(true)}
      />
    </span>
  );
}

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__top">
          <div className="foot__brand">
            <Logo className="foot__logo" variant="light" />
            <p>{t("footer.description")}</p>
          </div>

          <div>
            <h5>{t("footer.services")}</h5>
            <ul>
              <li><Link href="/shop">{t("footer.fullCatalog")}</Link></li>
              <li><Link href="/#proceso">{t("footer.process")}</Link></li>
              <li><Link href="/#confianza">{t("footer.trust")}</Link></li>
              <li><Link href="/#contacto">{t("footer.contactLink")}</Link></li>
            </ul>
          </div>

          <div>
            <h5>{t("footer.legal")}</h5>
            <ul>
              <li><Link href="/aviso-de-privacidad">{t("footer.privacy")}</Link></li>
              <li><Link href="/terminos-y-condiciones">{t("footer.terms")}</Link></li>
              <li><Link href="/politica-de-reembolsos">{t("footer.refund")}</Link></li>
            </ul>
          </div>

          <div>
            <h5>{t("footer.contact")}</h5>
            <ul className="foot__contact">
              <li>
                <Icon name="phone" size={16} />
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </li>
              <li>
                <Icon name="mail" size={16} />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="foot__bottom">
          <p>{t("footer.rights")}</p>
          <div className="pay">
            <span>{t("footer.secure")}</span>
            <PayBadge src="/visa.svg" label="Visa" />
            <PayBadge src="/etomin.svg" label="Etomin" />
            <PayBadge src="/mastercard.svg" label="Mastercard" />
          </div>
        </div>
      </div>
    </footer>
  );
}
