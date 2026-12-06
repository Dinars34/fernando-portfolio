import { useRef } from 'react'
import { ExperienceCard } from './components/ExperienceCard'
import { Footer } from './components/Footer'
import { HighlightsSection } from './components/HighlightsSection'
import { LanguageToggle } from './components/LanguageToggle'
import { ProjectCard } from './components/ProjectCard'
import { SectionHeading } from './components/SectionHeading'
import { Sidebar } from './components/Sidebar'
import { SpotlightBackground } from './components/SpotlightBackground'
import { useActiveSection } from './hooks/useActiveSection'
import { useMouseSpotlight } from './hooks/useMouseSpotlight'
import { useLanguage } from './i18n/LanguageContext'
import type { SectionId } from './i18n/types'

const SECTION_IDS: readonly SectionId[] = ['about', 'experience', 'projects', 'publications']

function PortfolioShell() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const { content } = useLanguage()
  const activeSection = useActiveSection(SECTION_IDS)

  useMouseSpotlight(rootRef)

  const { about, experience, projects, highlights } = content.sections

  return (
    <div ref={rootRef}>
      <SpotlightBackground>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:border focus:border-[#F59E0B] focus:bg-[#121821] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#F59E0B]"
        >
          {content.meta.skipToContent}
        </a>

        <LanguageToggle />

        <div className="mx-auto min-h-screen max-w-6xl px-6 py-12 md:px-12 md:py-16 lg:py-0">
          <div className="lg:flex lg:justify-between lg:gap-12">
            <Sidebar activeSection={activeSection} />

            <main id="main-content" className="pt-16 lg:w-[56%] lg:py-20">
              <section id="about" aria-label={about.heading} className="mb-20 scroll-mt-16 lg:mb-28 lg:scroll-mt-20">
                <SectionHeading label={about.heading} />
                <div className="max-w-[65ch] space-y-4 text-[15.5px] leading-[1.7] text-[#9CA3AF]">
                  {about.paragraphs.map((segments, pIdx) => (
                    <p key={pIdx}>
                      {segments.map((seg, sIdx) =>
                        seg.emphasis ? (
                          <span key={sIdx} className="font-medium text-[#F4F4F5]">
                            {seg.text}
                          </span>
                        ) : (
                          <span key={sIdx}>{seg.text}</span>
                        ),
                      )}
                    </p>
                  ))}
                </div>
              </section>

              <section id="experience" aria-label={experience.heading} className="mb-20 scroll-mt-16 lg:mb-28 lg:scroll-mt-20">
                <SectionHeading label={experience.heading} />
                <div className="space-y-8">
                  {experience.items.map((item) => (
                    <ExperienceCard key={item.id} item={item} />
                  ))}
                </div>
              </section>

              <section id="projects" aria-label={projects.heading} className="mb-20 scroll-mt-16 lg:mb-28 lg:scroll-mt-20">
                <SectionHeading label={projects.heading} />
                <div className="group/list space-y-6">
                  {projects.items.map((item) => (
                    <ProjectCard key={item.id} item={item} />
                  ))}
                </div>
              </section>

              <section id="publications" aria-label={highlights.heading} className="mb-20 scroll-mt-16 lg:mb-24 lg:scroll-mt-20">
                <SectionHeading label={highlights.heading} />
                <HighlightsSection />
              </section>

              <Footer />
            </main>
          </div>
        </div>
      </SpotlightBackground>
    </div>
  )
}

export default function App() {
  return <PortfolioShell />
}
