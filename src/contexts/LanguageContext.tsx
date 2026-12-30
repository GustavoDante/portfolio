import React, { createContext } from 'react'

export type Language = 'en' | 'pt'

interface LanguageContextData {
  language: Language
  setLanguageAndSave: (language: Language) => void
}

export const LanguageContext = createContext({} as LanguageContextData)

interface LanguageProviderProps {
  children: React.ReactNode
}

function readStoredLanguage(): Language {
  if (typeof window === 'undefined') return 'pt'
  return (sessionStorage.getItem('language') as Language) || 'pt'
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = React.useState<Language>(readStoredLanguage)

  React.useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
  }, [language])

  function setLanguageAndSave(language: Language) {
    sessionStorage.setItem('language', language)
    setLanguage(language)
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguageAndSave }}>
      {children}
    </LanguageContext.Provider>
  )
}
