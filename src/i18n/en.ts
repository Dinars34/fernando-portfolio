import type { PortfolioContent } from './types'

export const CONTACT_INFO = {
  email: 'fernandosetiawan757@gmail.com',
  githubUrl: 'https://github.com/Dinars34',
  linkedinUrl: 'https://www.linkedin.com/in/fernando-dinar-setiawan',
  kattisUrl: 'https://open.kattis.com/users/fernando-dinar-setiawan',
  resumePath: '/resume.pdf',
  brittanyUrl: 'https://brittanychiang.com/',
} as const

export const en: PortfolioContent = {
  meta: {
    skipToContent: 'Skip to Content',
    langToggleAria: 'Switch site language',
  },
  sidebar: {
    statusBadge: 'Open to 2027 SWE Internships',
    name: 'Fernando Dinar Setiawan',
    headline: 'Software Engineer · Systems & Backend',
    tagline: 'I build reliable REST APIs, networked systems in Rust, and clean web interfaces.',
    navItems: [
      { id: 'about', label: 'ABOUT' },
      { id: 'experience', label: 'EXPERIENCE' },
      { id: 'projects', label: 'PROJECTS' },
      { id: 'publications', label: 'PUBLICATIONS & CP' },
    ],
    resumeBtn: 'View Full Résumé',
    copyEmailBtn: 'Copy Email',
    copiedEmailBtn: 'Copied!',
    socialAria: {
      github: 'GitHub profile',
      linkedin: 'LinkedIn profile',
      email: 'Send email',
      kattis: 'Kattis profile',
    },
  },
  sections: {
    about: {
      heading: 'ABOUT',
      paragraphs: [
        [
          { text: 'I am a final-year Informatics Engineering undergraduate at ' },
          { text: 'Universitas Negeri Semarang', emphasis: true },
          { text: ' (GPA 3.41/4.00, expected 2027) focusing on ' },
          { text: 'backend services, API contracts, and systems programming', emphasis: true },
          { text: '.' },
        ],
        [
          { text: 'Most recently, I interned as a ' },
          { text: 'Software Engineer Intern', emphasis: true },
          { text: ' at the ' },
          { text: 'Ministry of National Development Planning (Kementerian PPN/Bappenas)', emphasis: true },
          {
            text: ', where I defined an OpenAPI 3.1 contract, built a FastAPI + SQLite mock backend, and contributed to a React + TypeScript prototype for human-in-the-loop dataset curation. Outside web APIs, I enjoy building concurrency-focused tools in ',
          },
          { text: 'Rust', emphasis: true },
          { text: ' (such as a non-blocking Layer 4 TCP load balancer) and sharpening problem-solving fundamentals on ' },
          { text: 'Kattis', emphasis: true },
          { text: ' (Top 25 Central Java).' },
        ],
      ],
    },
    experience: {
      heading: 'EXPERIENCE',
      items: [
        {
          id: 'bappenas-2026',
          period: 'SEP — DEC 2026',
          role: 'Software Engineer Intern',
          organization: 'Ministry of National Development Planning (Kementerian PPN/Bappenas) — Pusdatinrenbang',
          location: 'Jakarta, Indonesia',
          bullets: [
            'Defined an OpenAPI 3.1 contract (13 endpoints) for an AI-assisted schema-matching web prototype, decoupling the frontend from a teammate’s embedding/LLM matching service so live integration worked without changing UI code.',
            'Built REST API schemas, validation models, and a 6-table SQLite mock backend using FastAPI and Pydantic v2 to support file uploads, async job polling, and human-in-the-loop review workflows.',
            'Contributed to an 11-page React + TypeScript web interface (upload, schema-diff review, catalog tracking, history) and verified core flows against automated API and browser test suites.',
            'Configured a local Docker integration environment to connect the web app with the live matching service across 21 synthetic scenarios and delivered a live demo to the team.',
          ],
          tech: ['OpenAPI 3.1', 'FastAPI', 'Pydantic v2', 'SQLite', 'React', 'TypeScript', 'Docker'],
        },
      ],
    },
    projects: {
      heading: 'PROJECTS',
      items: [
        {
          id: 'rustgate',
          title: 'RustGate',
          subtitle: 'Non-Blocking L4 TCP Reverse Proxy & Load Balancer',
          architectureStrip: 'L4 TCP · Tokio Async · Lock-Free Atomic',
          description:
            'Engineered a non-blocking Layer 4 TCP reverse proxy and load balancer on the Tokio runtime achieving high concurrency on a single OS thread. Implements a trait-based LoadBalancer with lock-free atomic round-robin routing, zero-cost bidirectional byte streaming (tokio::io::copy_bidirectional), 3-second upstream timeouts, clean TCP Half-Close (FIN) teardown, and async mock-server integration tests.',
          tech: ['Rust', 'Tokio', 'TCP/IP', 'Async I/O'],
          href: 'https://github.com/Dinars34/rustgate',
          linkLabel: 'GitHub',
          isExternal: true,
        },
        {
          id: 'schema-matcher',
          title: 'Schema Matcher',
          subtitle: 'AI-Assisted Metadata Curation Prototype (Bappenas Internship)',
          architectureStrip: 'OpenAPI 3.1 · 13 Endpoints · FastAPI + React Prototype',
          description:
            'Contract-first web prototype built during the Bappenas internship to support human-in-the-loop review of tabular spreadsheet datasets using synthetic evaluation data. Combines browser-side Excel pre-checks, FastAPI + SQLite contract simulation, an 11-page React + TypeScript UI, and containerized live integration testing.',
          tech: ['OpenAPI 3.1', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'Docker'],
          href: '#experience',
          linkLabel: 'Internship Overview',
          isExternal: false,
        },
        {
          id: 'minigrep',
          title: 'Minigrep',
          subtitle: 'Modular CLI Text Search Tool',
          architectureStrip: 'Rust CLI · Binary/Library Crates · Unit Tested',
          description:
            'Command-line file search utility written in Rust supporting case-sensitive and case-insensitive matching via IGNORE_CASE. Separates binary and library crates (main.rs / lib.rs), enforces explicit Result and Box<dyn Error> error propagation with clean stdout/stderr separation, and includes unit tests.',
          tech: ['Rust', 'CLI', 'Unit Testing'],
          href: 'https://github.com/Dinars34/minigrep',
          linkLabel: 'GitHub',
          isExternal: true,
        },
      ],
    },
    highlights: {
      heading: 'PUBLICATIONS & CP',
      subHeadings: {
        publications: 'Publications',
        competitiveProgramming: 'Competitive Programming',
        certifications: 'Certifications',
      },
      publications: [
        {
          title: 'Performance Evaluation of TabPFN for Student Depression Prediction Across Varying Sample Sizes',
          meta: 'Co-author · JIKI (Jurnal Ilmu Komputer dan Informasi), DOAJ-indexed · Jul 2026',
          doiLabel: 'DOI: 10.21609/jiki.v19i2.1716',
          href: 'https://doi.org/10.21609/jiki.v19i2.1716',
        },
      ],
      competitiveProgramming: [
        {
          platform: 'Kattis',
          summary: '85 problems solved — Top 25 Central Java, Indonesia (CP4 Ch. 1, ACM ICPC & Gemastik prep)',
          href: 'https://open.kattis.com/users/fernando-dinar-setiawan',
          linkLabel: 'Profile',
        },
        {
          platform: 'UVa Online Judge',
          summary: '36 problems solved — systematic practice using Competitive Programming 4 problem sets',
          href: 'https://uhunt.onlinejudge.org/id/1668675',
          linkLabel: 'uHunt',
        },
      ],
      certifications: [
        {
          title: 'CCNA: Introduction to Networks',
          issuer: 'Cisco',
          href: 'https://www.credly.com/badges/fbf698ae-4fb2-423f-a1b1-d6a65334f2aa/public_url',
          linkLabel: 'Credential',
        },
        {
          title: 'GitHub Repository Management & Open-Source Practices',
          issuer: 'Microsoft',
        },
      ],
    },
  },
  footer: {
    text: 'Built with Vite, React, TypeScript & Tailwind CSS. Layout inspired by',
    attributionLinkLabel: 'Brittany Chiang',
  },
}
