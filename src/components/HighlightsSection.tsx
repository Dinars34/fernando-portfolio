import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export function HighlightsSection() {
  const { content } = useLanguage()
  const { highlights } = content.sections

  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-3 font-mono text-xs font-medium tracking-wider text-[#E4E4E7] uppercase">
          {highlights.subHeadings.publications}
        </h3>
        <div className="space-y-3">
          {highlights.publications.map((pub) => (
            <a
              key={pub.href}
              href={pub.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-lg border border-transparent p-4 -mx-4 transition-all duration-200 hover:border-[#1E2631] hover:bg-[#121821]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-[15px] font-medium leading-snug text-[#F4F4F5] transition-colors group-hover:text-[#F59E0B]">
                  {pub.title}
                </p>
                <ArrowUpRight
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7280] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F59E0B]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 text-sm text-[#9CA3AF]">{pub.meta}</p>
              <p className="mt-1 font-mono text-[11px] text-[#6B7280] group-hover:text-[#D1D5DB]">
                {pub.doiLabel}
              </p>
            </a>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-mono text-xs font-medium tracking-wider text-[#E4E4E7] uppercase">
          {highlights.subHeadings.competitiveProgramming}
        </h3>
        <div className="space-y-2.5">
          {highlights.competitiveProgramming.map((cp) => (
            <a
              key={cp.platform}
              href={cp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 rounded-lg border border-transparent p-3.5 -mx-3.5 transition-all duration-200 hover:border-[#1E2631] hover:bg-[#121821]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
            >
              <div>
                <p className="text-sm font-semibold text-[#F4F4F5] transition-colors group-hover:text-[#F59E0B]">
                  {cp.platform}
                </p>
                <p className="mt-0.5 text-[14px] text-[#9CA3AF]">{cp.summary}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 pt-0.5 font-mono text-xs text-[#9CA3AF] transition-colors group-hover:text-[#F59E0B]">
                <span>{cp.linkLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-mono text-xs font-medium tracking-wider text-[#E4E4E7] uppercase">
          {highlights.subHeadings.certifications}
        </h3>
        <ul className="space-y-2.5">
          {highlights.certifications.map((cert) => (
            <li key={cert.title}>
              {cert.href ? (
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-lg border border-transparent p-3.5 -mx-3.5 transition-all duration-200 hover:border-[#1E2631] hover:bg-[#121821]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                >
                  <div>
                    <span className="text-sm font-medium text-[#F4F4F5] transition-colors group-hover:text-[#F59E0B]">
                      {cert.title}
                    </span>
                    <span className="ml-2 inline-block whitespace-nowrap font-mono text-xs text-[#6B7280]">
                      — {cert.issuer}
                    </span>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-[#9CA3AF] transition-colors group-hover:text-[#F59E0B]">
                    <span>{cert.linkLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              ) : (
                <div className="p-3.5 -mx-3.5">
                  <span className="text-sm font-medium text-[#E4E4E7]">{cert.title}</span>
                  <span className="ml-2 inline-block whitespace-nowrap font-mono text-xs text-[#6B7280]">
                    — {cert.issuer}
                  </span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
