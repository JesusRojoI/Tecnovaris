"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { isLang, translate, translateArray, type Lang } from "@/lib/i18n";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (path: string, vars?: Record<string, string | number>) => string;
  ta: <T = string>(path: string) => T[];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "tecnovaris-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("lang");
    const fromStorage = window.localStorage.getItem(STORAGE_KEY);
    const initial = isLang(fromUrl) ? fromUrl : isLang(fromStorage) ? fromStorage : "es";
    setLangState(initial);
    document.documentElement.lang = initial;
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    window.localStorage.setItem(STORAGE_KEY, next);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState({}, "", url.toString());
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: (path, vars) => translate(lang, path, vars),
      ta: <T,>(path: string) => translateArray<T>(lang, path),
    }),
    [lang, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage debe usarse dentro de LanguageProvider");
  return ctx;
}
