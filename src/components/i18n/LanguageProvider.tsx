"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { siteContentByLocale } from "@/data/siteContent";
import type { Locale, SiteContent } from "@/types/content";

const STORAGE_KEY = "anak-gemilang-locale";

const HTML_LANG_MAP: Record<Locale, string> = {
  id: "id",
  en: "en",
  zh: "zh-CN",
};

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  content: SiteContent;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "id",
  setLocale: () => {},
  content: siteContentByLocale.id,
});

function isLocale(value: string | null): value is Locale {
  return value === "id" || value === "en" || value === "zh";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("id");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isLocale(saved)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLocaleState(saved);
        document.documentElement.lang = HTML_LANG_MAP[saved];
      }
    } catch {
      // Ignore storage restrictions in private browsing
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = HTML_LANG_MAP[next];
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        content: siteContentByLocale[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
