import es from "@/dictionaries/es.json";
import en from "@/dictionaries/en.json";

export type Lang = "es" | "en";

export const dictionaries = { es, en } as const;

export function isLang(value: string | null | undefined): value is Lang {
  return value === "es" || value === "en";
}

/** Devuelve un texto del diccionario mediante una ruta con puntos. */
export function translate(
  lang: Lang,
  path: string,
  vars?: Record<string, string | number>
): string {
  const dict = dictionaries[lang] as unknown as Record<string, unknown>;
  const raw = path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object" && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, dict);

  let text = typeof raw === "string" ? raw : "";
  if (vars) {
    for (const [key, value] of Object.entries(vars)) {
      text = text.replace(`{${key}}`, String(value));
    }
  }
  return text;
}

/** Devuelve un array de elementos del diccionario (textos u objetos). */
export function translateArray<T = string>(lang: Lang, path: string): T[] {
  const dict = dictionaries[lang] as unknown as Record<string, unknown>;
  const raw = path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object" && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, dict);
  return Array.isArray(raw) ? (raw as T[]) : [];
}
