import { cookies } from "next/headers";
import type { DefaultTranslations } from "./types";

const dictionaries: Record<string, () => Promise<DefaultTranslations>> = {
  en: () => import("./dictionaries/en.json").then((module) => module.default),
  es: () => import("./dictionaries/es.json").then((module) => module.default),
  qu: () => import("./dictionaries/qu.json").then((module) => module.default),
};

export type Locale = keyof typeof dictionaries;

export const defaultLocale: Locale = "en";

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const localeCookie = cookieStore.get("NEXT_LOCALE")?.value as Locale;
  if (localeCookie && Object.keys(dictionaries).includes(localeCookie)) {
    return localeCookie;
  }
  return defaultLocale;
}

export async function getDictionary(locale: Locale) {
  const loadDict = dictionaries[locale] || dictionaries[defaultLocale];
  return loadDict();
}
