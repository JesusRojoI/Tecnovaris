"use client";

import { useState } from "react";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/components/LanguageProvider";

export function Pipeline() {
  const { t, ta } = useLanguage();
  const [active, setActive] = useState(0);
  const steps = ta<{ title: string; description: string }>("process.steps");

  return (
    <div className="pipeline">
      {steps.map((step, i) => (
        <div
          key={i}
          className={`pstep ${active === i ? "is-on" : ""}`}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          onClick={() => setActive(i)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setActive(i);
          }}
          tabIndex={0}
          role="button"
          aria-pressed={active === i}
        >
          <div className="pstep__n">0{i + 1}</div>
          <div className="pstep__bar">
            <i />
          </div>
          <h4>{t(`process.steps.${i}.title`)}</h4>
          <p>{step.description}</p>
          {i < steps.length - 1 && (
            <span className="pstep__arrow" aria-hidden="true">
              <Icon name="arrow" size={18} />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
