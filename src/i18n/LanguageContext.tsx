import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { en } from './en'
import { id } from './id'
import type { Language, PortfolioContent } from './types'

const STORAGE_KEY = 'portfolio_lang'

interface LanguageContextValue {
  language: Language
  setLanguage: (lang: Language) => void
  content: PortfolioContent
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function isValidLanguage(value: string | null): value is Language {
  return value === 'en' || value === 'id'
}

function resolveInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en'

  const params = new URLSearchParams(window.location.search)
  const queryLang = params.get('lang')
  if (isValidLanguage(queryLang)) {
    return queryLang
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isValidLanguage(stored)) {
      return stored
    }
  } catch {
    // Ignore storage access errors in strict privacy/sandbox modes.
  }

  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(resolveInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = useCallback((nextLang: Language) => {
    setLanguageState(nextLang)
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang)
    } catch {
      // Ignore storage access errors in strict privacy/sandbox modes.
    }
  }, [])

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      content: language === 'id' ? id : en,
    }),
    [language, setLanguage],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
