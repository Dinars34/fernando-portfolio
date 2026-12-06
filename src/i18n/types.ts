export type Language = 'en' | 'id'

export type SectionId = 'about' | 'experience' | 'projects' | 'publications'

export interface RichTextSegment {
  text: string
  emphasis?: boolean
}

export interface NavItem {
  id: SectionId
  label: string
}

export interface ExperienceItem {
  id: string
  period: string
  role: string
  organization: string
  location: string
  bullets: string[]
  tech: string[]
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  architectureStrip: string
  description: string
  tech: string[]
  href: string
  linkLabel: string
  isExternal: boolean
}

export interface PublicationItem {
  title: string
  meta: string
  doiLabel: string
  href: string
}

export interface CompetitiveProfile {
  platform: string
  summary: string
  href: string
  linkLabel: string
}

export interface CertificationItem {
  title: string
  issuer: string
  href?: string
  linkLabel?: string
}

export interface PortfolioContent {
  meta: {
    skipToContent: string
    langToggleAria: string
  }
  sidebar: {
    statusBadge: string
    name: string
    headline: string
    tagline: string
    navItems: NavItem[]
    resumeBtn: string
    copyEmailBtn: string
    copiedEmailBtn: string
    socialAria: {
      github: string
      linkedin: string
      email: string
      kattis: string
    }
  }
  sections: {
    about: {
      heading: string
      paragraphs: RichTextSegment[][]
    }
    experience: {
      heading: string
      items: ExperienceItem[]
    }
    projects: {
      heading: string
      items: ProjectItem[]
    }
    highlights: {
      heading: string
      subHeadings: {
        publications: string
        competitiveProgramming: string
        certifications: string
      }
      publications: PublicationItem[]
      competitiveProgramming: CompetitiveProfile[]
      certifications: CertificationItem[]
    }
  }
  footer: {
    text: string
    attributionLinkLabel: string
  }
}
