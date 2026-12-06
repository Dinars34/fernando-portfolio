import type { PortfolioContent } from './types'

export const id: PortfolioContent = {
  meta: {
    skipToContent: 'Langsung ke Konten',
    langToggleAria: 'Ganti bahasa situs',
  },
  sidebar: {
    statusBadge: 'Terbuka untuk Magang SWE 2027',
    name: 'Fernando Dinar Setiawan',
    headline: 'Software Engineer · Sistem & Backend',
    tagline: 'Saya membangun REST API yang andal, sistem jaringan dengan Rust, serta antarmuka web yang bersih.',
    navItems: [
      { id: 'about', label: 'TENTANG' },
      { id: 'experience', label: 'PENGALAMAN' },
      { id: 'projects', label: 'PROYEK' },
      { id: 'publications', label: 'PUBLIKASI & CP' },
    ],
    resumeBtn: 'Lihat CV Lengkap',
    copyEmailBtn: 'Salin Email',
    copiedEmailBtn: 'Tersalin!',
    socialAria: {
      github: 'Profil GitHub',
      linkedin: 'Profil LinkedIn',
      email: 'Kirim email',
      kattis: 'Profil Kattis',
    },
  },
  sections: {
    about: {
      heading: 'TENTANG',
      paragraphs: [
        [
          { text: 'Saya adalah mahasiswa tingkat akhir Teknik Informatika di ' },
          { text: 'Universitas Negeri Semarang', emphasis: true },
          { text: ' (IPK 3,41/4,00, target lulus 2027) dengan fokus pada ' },
          { text: 'layanan backend, desain kontrak API, dan pemrograman sistem', emphasis: true },
          { text: '.' },
        ],
        [
          { text: 'Baru-baru ini, saya menjalani magang sebagai ' },
          { text: 'Software Engineer Intern', emphasis: true },
          { text: ' di ' },
          { text: 'Kementerian PPN/Bappenas (Pusdatinrenbang)', emphasis: true },
          {
            text: ', menyusun kontrak OpenAPI 3.1, membangun peladen tiruan FastAPI + SQLite, serta berkontribusi pada prototipe React + TypeScript untuk kurasi dataset berbasis tinjauan manusia (human-in-the-loop). Di luar pengembangan API web, saya mendalami pemrograman sistem berbasis ',
          },
          { text: 'Rust', emphasis: true },
          { text: ' (Layer 4 TCP load balancer non-blokir) serta melatih fondasi algoritma di ' },
          { text: 'Kattis', emphasis: true },
          { text: ' (Peringkat 25 Besar Jawa Tengah).' },
        ],
      ],
    },
    experience: {
      heading: 'PENGALAMAN',
      items: [
        {
          id: 'bappenas-2026',
          period: 'SEP — DES 2026',
          role: 'Software Engineer Intern',
          organization: 'Kementerian PPN/Bappenas (Pusdatinrenbang)',
          location: 'Jakarta, Indonesia',
          bullets: [
            'Merancang kontrak OpenAPI 3.1 (13 endpoint) untuk prototipe web pencocokan skema berbantuan AI agar pengembangan antarmuka web terpisah dari layanan embedding/LLM rekan tim dan dapat diintegrasikan langsung tanpa mengubah kode UI.',
            'Membangun skema REST API, model validasi, serta mock backend SQLite enam tabel memakai FastAPI dan Pydantic v2 untuk alur unggah berkas, pemantauan tugas asinkron, dan kurasi human-in-the-loop.',
            'Berkontribusi pada antarmuka web React + TypeScript (11 halaman: unggah, perbandingan skema, katalog, dan riwayat) serta memverifikasi alur utama terhadap rangkaian pengujian API dan peramban otomatis.',
            'Menyiapkan lingkungan integrasi Docker lokal untuk menghubungkan aplikasi web ke layanan pencocokan riil pada 21 skenario sintetis dan melaksanakan demonstrasi langsung di hadapan tim.',
          ],
          tech: ['OpenAPI 3.1', 'FastAPI', 'Pydantic v2', 'SQLite', 'React', 'TypeScript', 'Docker'],
        },
      ],
    },
    projects: {
      heading: 'PROYEK',
      items: [
        {
          id: 'rustgate',
          title: 'RustGate',
          subtitle: 'Reverse Proxy & Load Balancer TCP L4 Non-Blokir',
          architectureStrip: 'L4 TCP · Tokio Async · Lock-Free Atomic',
          description:
            'Merancang reverse proxy dan load balancer TCP Layer 4 non-blokir di atas runtime Tokio untuk menangani banyak koneksi secara konkuren pada satu thread OS. Menerapkan abstraksi trait LoadBalancer dengan seleksi round-robin atomik tanpa kunci (lock-free), streaming dua arah (tokio::io::copy_bidirectional), batas waktu koneksi 3 detik, penanganan TCP Half-Close (FIN), serta uji integrasi asinkron dengan peladen tiruan.',
          tech: ['Rust', 'Tokio', 'TCP/IP', 'Async I/O'],
          href: 'https://github.com/Dinars34/rustgate',
          linkLabel: 'GitHub',
          isExternal: true,
        },
        {
          id: 'schema-matcher',
          title: 'Schema Matcher',
          subtitle: 'Prototipe Kurasi Metadata Berbantuan AI (Magang Bappenas)',
          architectureStrip: 'OpenAPI 3.1 · 13 Endpoints · FastAPI + React Prototype',
          description:
            'Prototipe web berbasis kontrak yang dibangun selama magang di Bappenas untuk mendukung penelaahan human-in-the-loop atas konsolidasi dataset lembar kerja memakai data evaluasi sintetis. Memadukan pra-pemeriksaan berkas Excel di peramban, simulasi kontrak FastAPI + SQLite, antarmuka React + TypeScript 11 halaman, serta uji integrasi dalam kontainer Docker.',
          tech: ['OpenAPI 3.1', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'Docker'],
          href: '#experience',
          linkLabel: 'Ringkasan Magang',
          isExternal: false,
        },
        {
          id: 'minigrep',
          title: 'Minigrep',
          subtitle: 'Alat Pencarian Teks CLI Modular',
          architectureStrip: 'Rust CLI · Binary/Library Crates · Unit Tested',
          description:
            'Utilitas pencarian teks baris-per-baris lewat terminal yang dibangun dengan Rust dengan dukungan mode peka huruf dan tidak peka huruf melalui variabel lingkungan IGNORE_CASE. Memisahkan binary dan library crate (main.rs / lib.rs), menerapkan penanganan galat terstruktur dengan Result dan Box<dyn Error>, serta dilengkapi uji unit.',
          tech: ['Rust', 'CLI', 'Unit Testing'],
          href: 'https://github.com/Dinars34/minigrep',
          linkLabel: 'GitHub',
          isExternal: true,
        },
      ],
    },
    highlights: {
      heading: 'PUBLIKASI & CP',
      subHeadings: {
        publications: 'Publikasi',
        competitiveProgramming: 'Pemrograman Kompetitif',
        certifications: 'Sertifikasi',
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
          summary: '85 soal terselesaikan — Peringkat 25 Besar Jawa Tengah (CP4 Bab 1, persiapan ACM ICPC & Gemastik)',
          href: 'https://open.kattis.com/users/fernando-dinar-setiawan',
          linkLabel: 'Profil',
        },
        {
          platform: 'UVa Online Judge',
          summary: '36 soal terselesaikan — latihan terstruktur menggunakan kumpulan soal Competitive Programming 4',
          href: 'https://uhunt.onlinejudge.org/id/1668675',
          linkLabel: 'uHunt',
        },
      ],
      certifications: [
        {
          title: 'CCNA: Introduction to Networks',
          issuer: 'Cisco',
          href: 'https://www.credly.com/badges/fbf698ae-4fb2-423f-a1b1-d6a65334f2aa/public_url',
          linkLabel: 'Kredensial',
        },
        {
          title: 'GitHub Repository Management & Open-Source Practices',
          issuer: 'Microsoft',
        },
      ],
    },
  },
  footer: {
    text: 'Dibangun dengan Vite, React, TypeScript & Tailwind CSS. Tata letak terinspirasi oleh',
    attributionLinkLabel: 'Brittany Chiang',
  },
}
