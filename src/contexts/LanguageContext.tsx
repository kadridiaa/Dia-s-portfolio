import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { Lang, Text } from "@/data/portfolio";

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (text: Text) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const savedLang = (): Lang => {
  try {
    return localStorage.getItem("lang") === "en" ? "en" : "fr";
  } catch {
    return "fr";
  }
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>(savedLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      // Stockage indisponible (navigation privée) : la langue n'est simplement pas mémorisée.
    }
  }, [lang]);

  return (
    <LanguageContext.Provider
      value={{ lang, toggleLang: () => setLang((l) => (l === "fr" ? "en" : "fr")), t: (text) => text[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
