"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Locale, translations } from "@/data/translations";

type Theme = "light" | "dark";

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  locale: Locale;
  toggleLocale: () => void;
  t: (typeof translations)[Locale];
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const savedTheme = localStorage.getItem("interactup-theme") as Theme | null;
    const initialTheme = savedTheme ?? "dark";
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");

    const savedLocale = localStorage.getItem("interactup-locale") as Locale | null;
    if (savedLocale === "en" || savedLocale === "hi") {
      setLocale(savedLocale);
    }
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("interactup-theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  const toggleLocale = () => {
    const next: Locale = locale === "en" ? "hi" : "en";
    setLocale(next);
    localStorage.setItem("interactup-locale", next);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        locale,
        toggleLocale,
        t: translations[locale],
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
