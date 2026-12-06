import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import type { ProjectItem } from '../i18n/types'

export function ProjectCard({ item }: { item: ProjectItem }) {
  const linkProps = item.isExternal
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <article className="group relative rounded-lg border border-transparent p-4 -mx-4 transition-all duration-200 hover:border-[#1E2631] hover:bg-[#121821]/80 lg:group-hover/list:opacity-55 lg:hover:!opacity-100">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-base font-semibold leading-snug text-[#F4F4F5] transition-colors group-hover:text-[#F59E0B]">
          <a
            href={item.href}
            {...linkProps}
            className="rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
          >
            <span className="absolute inset-0 rounded-lg" aria-hidden="true" />
            <span>{item.title}</span>{' '}
            <span className="text-sm font-normal text-[#9CA3AF]">— {item.subtitle}</span>
          </a>
        </h3>

        <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono text-xs text-[#9CA3AF] transition-colors group-hover:text-[#F59E0B]">
          <span>{item.linkLabel}</span>
          {item.isExternal ? (
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          ) : (
            <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
          )}
        </span>
      </div>

      <div className="mt-2 inline-block rounded border border-[#1E2631] bg-[#0B0F14]/90 px-2.5 py-1 font-mono text-[11px] text-[#D1D5DB]">
        {item.architectureStrip}
      </div>

      <p className="mt-3 max-w-[65ch] text-[14.5px] leading-relaxed text-[#9CA3AF]">
        {item.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Project stack">
        {item.tech.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-[#F59E0B]/20 bg-[#F59E0B]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#FBBF24]"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  )
}
