"use client";

import Link from "next/link";
import { Icon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { HeroDiagram } from "@/components/HeroDiagram";
import { Pipeline } from "@/components/Pipeline";
import { Recommender } from "@/components/Recommender";
import { ProductCard } from "@/components/ProductCard";
import { ContactForm } from "@/components/ContactForm";
import { useLanguage } from "@/components/LanguageProvider";
import { products } from "@/lib/products";
import { SITE } from "@/lib/site";

export default function HomePage() {
  const { t, ta } = useLanguage();
  const capIcons = ["message", "layers", "link", "funnel", "bell", "settings"];
  const capabilities = ta<{ title: string; description: string }>("capabilities.items");

  return (
    <>
      {/* HERO */}
      <section className="hero hero--photo">
        <div className="hero__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero.jpg" alt="Grupo trabajando con sistemas automáticos" fetchPriority="high" decoding="async" />
          <div className="hero__scrim" />
        </div>
        <div className="wrap hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">{t("hero.eyebrow")}</p>
            <h1>{t("hero.title")}</h1>
            <p className="hero__lead">{t("hero.lead")}</p>
            <div className="hero__actions">
              <Link href="/shop" className="btn btn--primary btn--lg">{t("hero.ctaCatalog")}</Link>
              <Link href="/#proceso" className="btn btn--ghost btn--lg">
                {t("hero.ctaProcess")} <Icon name="arrow" size={18} />
              </Link>
            </div>
            <div className="hero__assure">
              <span><Icon name="check" size={16} /> {t("hero.assure1")}</span>
              <span><Icon name="check" size={16} /> {t("hero.assure2")}</span>
              <span><Icon name="check" size={16} /> {t("hero.assure3")}</span>
            </div>
          </div>
          <HeroDiagram />
        </div>
      </section>

      {/* GARANTÍAS */}
      <div className="assurebar">
        <div className="wrap">
          <span><Icon name="shield" size={18} /> {t("assure.secure")}</span>
          <span><Icon name="file" size={18} /> {t("assure.vat")}</span>
          <span><Icon name="check" size={18} /> {t("assure.documented")}</span>
          <span><Icon name="headset" size={18} /> {t("assure.support")}</span>
        </div>
      </div>

      {/* CAPACIDADES */}
      <section className="section">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">{t("capabilities.eyebrow")}</p>
            <h2>{t("capabilities.title")}</h2>
            <p>{t("capabilities.lead")}</p>
          </Reveal>
          <div className="grid grid--3">
            {capabilities.map((item, i) => (
              <Reveal key={i} as="article" className="cap" delay={i * 70}>
                <div className="cap__icn"><Icon name={capIcons[i]} size={24} /></div>
                <h3>{t(`capabilities.items.${i}.title`)}</h3>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DATOS / INTEGRACIÓN */}
      <section className="section section--paper2">
        <div className="wrap">
          <Reveal className="split split--data">
            <div className="split__media">
              <div className="ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/data.jpg" alt="Pantalla con indicadores de la operación" loading="lazy" decoding="async" />
              </div>
              <div className="split__chip">
                <span className="ic"><Icon name="chart" size={20} /></span>
                <span><b>{t("data.chipTitle")}</b>{t("data.chipText")}</span>
              </div>
            </div>
            <div className="split__body">
              <p className="eyebrow">{t("data.eyebrow")}</p>
              <h2>{t("data.title")}</h2>
              <p className="lead">{t("data.lead")}</p>
              <ul className="split__list">
                <li><Icon name="check" size={17} /> {t("data.list1")}</li>
                <li><Icon name="check" size={17} /> {t("data.list2")}</li>
                <li><Icon name="check" size={17} /> {t("data.list3")}</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROCESO */}
      <section className="section" id="proceso">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">{t("process.eyebrow")}</p>
            <h2>{t("process.title")}</h2>
            <p>{t("process.lead")}</p>
          </Reveal>
          <Reveal><Pipeline /></Reveal>
        </div>
      </section>

      {/* EQUIPO */}
      <section className="section section--paper2">
        <div className="wrap">
          <Reveal className="split split--team split--rev">
            <div className="split__media">
              <div className="ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/team.jpg" alt="Personal revisando sus flujos de trabajo" loading="lazy" decoding="async" />
              </div>
            </div>
            <div className="split__body">
              <p className="eyebrow">{t("team.eyebrow")}</p>
              <h2>{t("team.title")}</h2>
              <p className="lead">{t("team.lead")}</p>
              <ul className="split__list">
                <li><Icon name="check" size={17} /> {t("team.list1")}</li>
                <li><Icon name="check" size={17} /> {t("team.list2")}</li>
                <li><Icon name="check" size={17} /> {t("team.list3")}</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* RECOMENDADOR */}
      <section className="section">
        <div className="wrap">
          <Reveal><Recommender /></Reveal>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section className="section section--paper2">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">{t("catalog.eyebrow")}</p>
            <h2>{t("catalog.title")}</h2>
            <p>{t("catalog.lead")}</p>
          </Reveal>
          <div className="cards">
            {products.map((product, i) => (
              <Reveal key={product.id} delay={(i % 3) * 60}>
                <ProductCard product={product} showDescription={false} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONFIANZA */}
      <section className="band section" id="confianza">
        <div className="band__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/trust.jpg" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        </div>
        <div className="band__scrim" />
        <div className="wrap">
          <Reveal className="section-head section-head--light">
            <p className="eyebrow">{t("trust.eyebrow")}</p>
            <h2>{t("trust.title")}</h2>
          </Reveal>
          <Reveal className="trust">
            <div className="trust__item"><div className="stat">10</div><div className="lbl">{t("trust.stat1")}</div></div>
            <div className="trust__item"><div className="stat">2–4</div><div className="lbl">{t("trust.stat2")}</div></div>
            <div className="trust__item"><div className="stat">100%</div><div className="lbl">{t("trust.stat3")}</div></div>
          </Reveal>
          <Reveal className="assurances">
            <div className="assurance">
              <Icon name="shield" size={24} />
              <div><h4>{t("trust.a1title")}</h4><p>{t("trust.a1")}</p></div>
            </div>
            <div className="assurance">
              <Icon name="file" size={24} />
              <div><h4>{t("trust.a2title")}</h4><p>{t("trust.a2")}</p></div>
            </div>
            <div className="assurance">
              <Icon name="refresh" size={24} />
              <div><h4>{t("trust.a3title")}</h4><p>{t("trust.a3")}</p></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="section section--ink">
        <div className="wrap">
          <Reveal className="cta-final">
            <h2>{t("cta.title")}</h2>
            <p>{t("cta.lead")}</p>
            <div className="hero__actions">
              <Link href="/shop" className="btn btn--primary btn--lg">{t("cta.catalog")}</Link>
              <a href={`mailto:${SITE.email}`} className="btn btn--ghost btn--lg">{t("cta.talk")}</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* COTIZACIÓN + CONTACTO */}
      <section className="section section--paper2" id="contacto">
        <div className="wrap">
          <Reveal className="pay-banner">
            <p><strong>{t("quoteBanner.strong")}</strong> {t("quoteBanner.text")}</p>
            <Link href="/personalizado" className="btn btn--primary">{t("quoteBanner.button")}</Link>
          </Reveal>
          <Reveal className="contact">
            <div className="contact__info">
              <p className="eyebrow">{t("contact.eyebrow")}</p>
              <h2>{t("contact.title")}</h2>
              <p className="contact__lead">{t("contact.lead")}</p>
              <ul className="contact__meta">
                <li><Icon name="mail" size={18} /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                <li><Icon name="phone" size={18} /><a href={SITE.phoneHref}>{SITE.phone}</a></li>
              </ul>
            </div>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
