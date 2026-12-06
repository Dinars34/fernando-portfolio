import { useLanguage } from '../i18n/LanguageContext'
import type { Language } from '../i18n/types'

const LANGUAGES: readonly { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'id', label: 'ID' },
]

export function LanguageToggle() {
  const { language, setLanguage, content } = useLanguage()

  return (
    <div
      role="group"
      aria-label={content.meta.langToggleAria}
      className="fixed top-1.5 right-4 z-50 inline-flex items-center gap-0.5 rounded-full border border-[#1E2631] bg-[#121821]/90 p-1 font-mono text-xs shadow-lg backdrop-blur-md lg:top-5 lg:right-6"
    >
      {LANGUAGES.map(({ code, label }) => {
        const isActive = language === code
        return (
          <button
            key={code}
            type="button"
            aria-pressed={isActive}
            onClick={() => setLanguage(code)}
            className={`cursor-pointer rounded-full border px-2.5 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
              isActive
                ? 'border-[#F59E0B]/60 bg-[#F59E0B]/15 font-medium text-[#F59E0B]'
                : 'border-transparent text-[#9CA3AF] hover:text-[#F4F4F5]'
            }`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
