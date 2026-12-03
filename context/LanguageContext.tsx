"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import type { Language } from "@/data/projects"
import { translations, type Translations } from "@/data/translations"

type LanguageContextValue = {
  lang: Language
  setLang: (lang: Language) => void
  toggleLang: () => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

const STORAGE_KEY = "portfolio-lang"

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("es")

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === "es" || saved === "en") {
        setLangState(saved)
        document.documentElement.lang = saved
        return
      }
      const browserLang = navigator.language?.toLowerCase() ?? "es"
      if (browserLang.startsWith("en")) {
        setLangState("en")
        document.documentElement.lang = "en"
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
  }, [])

  const setLang = (next: Language) => {
    setLangState(next)
    document.documentElement.lang = next
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage write errors
    }
  }

  const toggleLang = () => {
    setLang(lang === "es" ? "en" : "es")
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
