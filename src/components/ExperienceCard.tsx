import type { ExperienceItem } from '../i18n/types'

export function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <article className="group relative grid gap-3 rounded-lg border border-transparent p-4 -mx-4 transition-all duration-200 hover:border-[#1E2631] hover:bg-[#121821]/80 sm:grid-cols-8 sm:gap-6">
      <header className="font-mono text-[11px] font-medium tracking-wider text-[#6B7280] uppercase sm:col-span-2 sm:pt-1">
        {item.period}
      </header>

      <div className="sm:col-span-6">
        <h3 className="text-base font-semibold leading-snug text-[#F4F4F5] transition-colors group-hover:text-[#F59E0B]">
          {item.role}
        </h3>
        <p className="mt-0.5 text-sm font-medium text-[#D1D5DB]">{item.organization}</p>
        <p className="mt-0.5 font-mono text-[11px] text-[#6B7280]">{item.location}</p>

        <ul className="mt-3.5 space-y-2 text-[14.5px] leading-relaxed text-[#9CA3AF]">
          {item.bullets.map((bullet, idx) => (
            <li key={idx} className="flex gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#F59E0B]/70" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {item.tech.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-[#F59E0B]/20 bg-[#F59E0B]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#FBBF24]"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
