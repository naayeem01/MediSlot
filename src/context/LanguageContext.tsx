"use client";
 
import React, { createContext, useContext, useState, useEffect } from "react";
 
type Language = "en" | "bn";
 
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}
 
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
 
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
 
  // Load from localStorage if available
  useEffect(() => {
    const saved = localStorage.getItem("medislot_lang") as Language;
    if (saved === "en" || saved === "bn") {
      setLanguageState(saved);
    }
  }, []);
 
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("medislot_lang", lang);
    document.documentElement.lang = lang;
  };
 
  const toggleLanguage = () => {
    const newLang = language === "en" ? "bn" : "en";
    setLanguage(newLang);
  };
 
  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
 
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
