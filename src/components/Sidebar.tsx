import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Terminal } from 'lucide-react'
import { CONTACT_INFO } from '../i18n/en'
import { useLanguage } from '../i18n/LanguageContext'
import type { SectionId } from '../i18n/types'

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

export function Sidebar({ activeSection }: { activeSection: SectionId }) {
  const { content } = useLanguage()
  const { sidebar } = content
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email)
      setCopied(true)
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`
    }
  }

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-20">
      <div>
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1E2631] bg-[#121821]/90 px-3 py-1 font-mono text-[11px] text-[#E4E4E7]">
          <span
            className="h-2 w-2 rounded-full bg-[#10B981] motion-safe:animate-pulse"
            aria-hidden="true"
          />
          <span>{sidebar.statusBadge}</span>
        </div>

        <h1 className="text-4xl font-bold tracking-[-0.025em] text-[#F4F4F5] sm:text-[42px] sm:leading-[1.1]">
          <a
            href="#about"
            className="rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
          >
            {sidebar.name}
          </a>
        </h1>

        <p className="mt-3 text-lg font-medium tracking-tight text-[#E4E4E7]">{sidebar.headline}</p>
        <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#9CA3AF]">{sidebar.tagline}</p>

        <nav className="mt-12 hidden lg:block" aria-label="Section navigation">
          <ul className="w-max space-y-2.5">
            {sidebar.navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="group flex items-center py-1.5 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
                  >
                    <span
                      className={`mr-4 h-px transition-all duration-200 ${
                        isActive
                          ? 'w-14 bg-[#F59E0B]'
                          : 'w-8 bg-[#374151] group-hover:w-14 group-hover:bg-[#F59E0B]'
                      }`}
                    />
                    <span
                      className={`font-mono text-xs tracking-[0.14em] transition-colors duration-200 ${
                        isActive ? 'font-medium text-[#F4F4F5]' : 'text-[#6B7280] group-hover:text-[#F4F4F5]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={CONTACT_INFO.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-3.5 py-2 font-mono text-xs font-medium text-[#F59E0B] transition-colors hover:border-[#F59E0B] hover:bg-[#F59E0B]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            <span>{sidebar.resumeBtn}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#1E2631] bg-[#121821] px-3.5 py-2 font-mono text-xs font-medium text-[#D1D5DB] transition-colors hover:border-[#374151] hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
            )}
            <span>{copied ? sidebar.copiedEmailBtn : sidebar.copyEmailBtn}</span>
          </button>
        </div>
      </div>

      <ul className="mt-8 flex items-center gap-5 lg:mt-0" aria-label="Social links">
        <li>
          <a
            href={CONTACT_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={sidebar.socialAria.github}
            title="GitHub"
            className="-m-1.5 block rounded p-1.5 text-[#9CA3AF] transition-colors hover:text-[#F59E0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            <GitHubIcon />
          </a>
        </li>
        <li>
          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={sidebar.socialAria.linkedin}
            title="LinkedIn"
            className="-m-1.5 block rounded p-1.5 text-[#9CA3AF] transition-colors hover:text-[#F59E0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            <LinkedInIcon />
          </a>
        </li>
        <li>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            aria-label={sidebar.socialAria.email}
            title={CONTACT_INFO.email}
            className="-m-1.5 block rounded p-1.5 text-[#9CA3AF] transition-colors hover:text-[#F59E0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
          </a>
        </li>
        <li>
          <a
            href={CONTACT_INFO.kattisUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={sidebar.socialAria.kattis}
            title="Kattis"
            className="-m-1.5 inline-flex items-center gap-1 rounded p-1.5 font-mono text-xs text-[#9CA3AF] transition-colors hover:text-[#F59E0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
            <span>Kattis</span>
          </a>
        </li>
      </ul>
    </header>
  )
}
