"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { dictionaries } from "../lib/dictionaries";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedLang = localStorage.getItem("lang");
    if (storedLang) {
      setLang(storedLang);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  }, [lang, mounted]);

  const toggleLang = () => {
    setLang((prev) => (prev === "en" ? "th" : "en"));
  };

  const t = dictionaries[lang];

  if (!mounted) {
    return (
      <LanguageContext.Provider value={{ lang: "en", toggleLang: () => {}, t: dictionaries["en"] }}>
        {children}
      </LanguageContext.Provider>
    );
  }

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
