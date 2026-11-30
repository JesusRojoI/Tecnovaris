"use client";

import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import type { LegalDoc } from "@/lib/legal";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const { lang } = useLanguage();

  return (
    <section className="section page-section legal-page">
      <div className="wrap wrap--narrow">
        <Reveal className="page-head">
          <h1>{doc.title[lang]}</h1>
          <p className="legal__updated">{doc.updated[lang]}</p>
        </Reveal>
        {doc.sections.map((section, i) => (
          <Reveal key={i} className="legal__section" delay={i * 40}>
            <h2>{section.heading[lang]}</h2>
            {section.paragraphs?.map((p, j) => <p key={j}>{p[lang]}</p>)}
            {section.bullets && (
              <ul>
                {section.bullets.map((b, j) => <li key={j}>{b[lang]}</li>)}
              </ul>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
