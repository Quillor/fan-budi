import { useState, type ReactNode } from "react";
import {
  LanguageContext,
  type Language,
  makeT,
} from "./languageStore";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem("fb-lang") as Language) ?? "en";
  });

  const t = makeT(language);

  const setLanguage = (lang: Language) => {
    localStorage.setItem("fb-lang", lang);
    setLanguageState(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
