"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function HeroDiagram() {
  const { t } = useLanguage();

  return (
    <div className="glasscard" aria-hidden="true">
      <div className="diagram__bar">
        <span className="diagram__dot" />
        <span className="diagram__dot" />
        <span className="diagram__dot" />
        <span className="diagram__title">{t("hero.diagramTitle")}</span>
      </div>
      <svg viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "auto" }}>
        <defs>
          <marker id="tvar" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0 0l6 3-6 3z" fill="#7FA8A3" />
          </marker>
        </defs>
        <g fontFamily="Manrope, sans-serif" fontWeight="600" fontSize="11" fill="#D7E8E4">
          <rect x="10" y="20" width="96" height="34" rx="9" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.18)" />
          <text x="58" y="41" textAnchor="middle">WhatsApp</text>
          <rect x="10" y="70" width="96" height="34" rx="9" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.18)" />
          <text x="58" y="91" textAnchor="middle">Correo</text>
          <rect x="10" y="120" width="96" height="34" rx="9" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.18)" />
          <text x="58" y="141" textAnchor="middle">Formularios</text>
          <rect x="10" y="170" width="96" height="34" rx="9" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.18)" />
          <text x="58" y="191" textAnchor="middle">CRM</text>
        </g>
        <rect x="165" y="78" width="96" height="80" rx="12" fill="#F2B544" />
        <text x="213" y="112" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fill="#0B2E39" fontWeight="800">
          Motor de
        </text>
        <text x="213" y="128" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fill="#0B2E39" fontWeight="800">
          orquestación
        </text>
        <g fontFamily="Manrope, sans-serif" fontWeight="600" fontSize="11" fill="#F7F9F7">
          <rect x="314" y="50" width="96" height="34" rx="9" fill="rgba(94,227,192,.14)" stroke="rgba(94,227,192,.55)" />
          <text x="362" y="71" textAnchor="middle">Clasificado</text>
          <rect x="314" y="100" width="96" height="34" rx="9" fill="rgba(94,227,192,.14)" stroke="rgba(94,227,192,.55)" />
          <text x="362" y="121" textAnchor="middle">Priorizado</text>
          <rect x="314" y="150" width="96" height="34" rx="9" fill="rgba(94,227,192,.14)" stroke="rgba(94,227,192,.55)" />
          <text x="362" y="171" textAnchor="middle">Respondido</text>
        </g>
        <g className="flow" stroke="#7FA8A3" strokeWidth="1.5" fill="none" markerEnd="url(#tvar)" opacity=".85">
          <path d="M106 37 C 140 37, 150 100, 164 100" />
          <path d="M106 87 C 135 87, 150 112, 164 112" />
          <path d="M106 137 C 135 137, 150 124, 164 124" />
          <path d="M106 187 C 140 187, 150 136, 164 136" />
          <path d="M261 104 C 290 104, 295 67, 313 67" />
          <path d="M261 118 C 290 118, 295 117, 313 117" />
          <path d="M261 132 C 290 132, 295 167, 313 167" />
        </g>
        <text x="210" y="236" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="11" fill="rgba(247,249,247,.65)">
          {t("hero.diagramCaption")}
        </text>
      </svg>
    </div>
  );
}
