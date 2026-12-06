import { CONTACT_INFO } from '../i18n/en'
import { useLanguage } from '../i18n/LanguageContext'

export function Footer() {
  const { content } = useLanguage()
  const { footer } = content

  return (
    <footer className="border-t border-[#1E2631]/70 pt-8 pb-6 text-xs leading-relaxed text-[#6B7280]">
      <p className="max-w-md">
        {footer.text}{' '}
        <a
          href={CONTACT_INFO.brittanyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#9CA3AF] transition-colors hover:text-[#F59E0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
        >
          {footer.attributionLinkLabel}
        </a>
        .
      </p>
    </footer>
  )
}
