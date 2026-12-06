import { useEffect, useState } from 'react'
import type { SectionId } from '../i18n/types'

export function useActiveSection(sectionIds: readonly SectionId[]): SectionId {
  const [activeId, setActiveId] = useState<SectionId>(sectionIds[0])

  useEffect(() => {
    if (sectionIds.length === 0) return

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length === 0) return

        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        const topId = visible[0].target.id as SectionId
        setActiveId(topId)
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0,
      },
    )

    elements.forEach((el) => observer.observe(el))

    const handleScrollBottom = () => {
      const reachedBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
      if (reachedBottom) {
        setActiveId(sectionIds[sectionIds.length - 1])
      }
    }

    window.addEventListener('scroll', handleScrollBottom, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScrollBottom)
    }
  }, [sectionIds])

  return activeId
}
