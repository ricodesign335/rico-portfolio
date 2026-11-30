import { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  brandName: 'RICO MUSTAMIN',
  navCtaLabel: 'Diskusikan Proyek Anda',
  whatsappNumber: '6281267765343',
  hero: {
    availabilityHeading: 'AVAILABLE FOR',
    availabilityText: 'Freelance Projects',
    locationLabel: "Jakarta / Remote · Portfolio Edition '26",
    heroDisplayWord: 'Rico Mustamin',
    headlinePrefix: 'Designs that inspire. ',
    headlineHighlight: 'Brands that connect.',
    disciplineLabel: 'Discipline',
    disciplineValue: 'Swiss Grid Systems & Brand Architecture',
    bioPrefix: 'Halo, saya ',
    bioName: 'Rico Mustamin',
    bioSuffix:
      ' — Graphic Designer & Art Director yang berfokus pada Brand Identity, Packaging Design, dan Editorial Layout.',
    ctaLabel: 'View Work',
    heroPhotoUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85',
    heroPhotoCaption: 'Rico Mustamin',
    heroPhotoSubcaption: 'Art Director · Jakarta',
    heroTrustCount: '4.9',
    heroTrustText: 'Trusted by forward-thinking brands worldwide.',
    testimonialQuote:
      'Rico delivered outstanding visual identity work that elevated our brand beyond expectations.',
    testimonialAuthor: 'ADITYA PRATAMA',
    testimonialRole: 'FOUNDER, NUSA ROASTERY',
    marqueeText: 'BRAND IDENTITY · PACKAGING DESIGN · ART DIRECTION · EDITORIAL SYSTEMS · SWISS TYPOGRAPHY',
    collaborationsLabel: 'Selected Collaborations',
    collaborations: [
      { id: 'col-1', name: 'Kopi Tuku', shape: 'circle' },
      { id: 'col-2', name: 'Studio Lokal', shape: 'square' },
      { id: 'col-3', name: 'Monograph Press', shape: 'triangle' },
      { id: 'col-4', name: 'Kinetik Labs', shape: 'cross' },
      { id: 'col-5', name: 'Nusa Roastery', shape: 'target' },
      { id: 'col-6', name: 'Arka Arch', shape: 'grid' },
    ],
  },
  work: {
    kicker: '01. Selected Works',
    headingPrefix: 'Curated Design ',
    headingHighlight: 'Archive.',
    categories: ['Branding', 'Social Media'],
    projects: [
      {
        id: 'nusa-roastery',
        title: 'Nusa Specialty Roastery',
        subtitle:
          'Sistem identitas visual & kemasan kopi single-origin berbasis tipografi Swiss.',
        category: 'Branding',
        year: '2026',
        client: 'Nusa Coffee Roasters',
        role: 'Lead Brand Designer & Packaging',
        layoutWidth: 'wide',
        image:
          'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=85',
        secondaryImage:
          'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=85',
        challenge:
          'Nusa Roastery membutuhkan sistem kemasan yang mampu membedakan 12 profil biji kopi Nusantara secara jelas di rak ritel tanpa mengorbankan estetika minimalis.',
        solution:
          'Menerapkan sistem grid modular Swiss dengan kode warna spesifik untuk tiap ketinggian tanam serta tipografi sans-serif kontras tinggi yang memudahkan pembacaan catatan rasa.',
      },
      {
        id: 'monograph-issue-09',
        title: 'Monograph Architecture Vol. 09',
        subtitle: 'Art direction & tata letak buku pameran arsitektur tropis kontemporer.',
        category: 'Branding',
        year: '2025',
        client: 'Monograph Press Jakarta',
        role: 'Editorial Designer & Art Director',
        layoutWidth: 'standard',
        image:
          'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=85',
        secondaryImage:
          'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=1200&q=85',
        challenge:
          'Menyatukan ratusan foto arsitektur berskala besar, denah teknis, dan esai kuratorial ke dalam 240 halaman buku cetak yang terasa lega namun tetap padat informasi.',
        solution:
          'Menggunakan sistem 12-kolom asimetris dengan margin lebar dan kertas uncoated bertekstur untuk menghadirkan pengalaman baca taktil yang tenang.',
      },
      {
        id: 'kinetic-bloom-series',
        title: 'Kinetic Botanicals Exhibition',
        subtitle: 'Seri poster grafis & sistem visual pameran untuk festival seni.',
        category: 'Branding',
        year: '2025',
        client: 'Jakarta Design Week',
        role: 'Illustrator & Printmaker',
        layoutWidth: 'standard',
        image:
          'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=85',
        secondaryImage:
          'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=85',
        challenge:
          'Menerjemahkan tema "Urban Ecology" menjadi rangkaian poster pameran yang mencolok dari jarak jauh sekaligus kaya detail saat diamati dari dekat.',
        solution:
          'Memadukan bentuk flora abstrak berbasis kurva vektor presisi dengan palet terbatas hitam pekat dan biru elektrik.',
      },
      {
        id: 'kinetik-labs-social',
        title: 'Kinetik Labs Digital Launch',
        subtitle: 'Sistem desain kampanye media sosial & aset gerak tipografi untuk produk digital.',
        category: 'Social Media',
        year: '2026',
        client: 'Kinetik Labs Singapore',
        role: 'Visual Designer & Motion Lead',
        layoutWidth: 'wide',
        image:
          'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=85',
        secondaryImage:
          'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=85',
        challenge:
          'Kinetik Labs memerlukan identitas kampanye peluncuran di Instagram dan LinkedIn yang menonjol di tengah feed teknologi yang seragam dan penuh klise.',
        solution:
          'Merancang 40+ komponen template editorial dengan tipografi tebal, diagram alur minimalis, dan mikro-animasi kinetik yang meningkatkan engagement organik sebesar 64% dalam 3 bulan.',
      },
      {
        id: 'forma-sound-records',
        title: 'Forma Sound Vinyl Series',
        subtitle: 'Desain sampul piringan hitam & sistem label untuk kolektif musik elektronik.',
        category: 'Branding',
        year: '2024',
        client: 'Forma Records Berlin/JKT',
        role: 'Cover Artist & Graphic Designer',
        layoutWidth: 'standard',
        image:
          'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=1100&q=85',
        secondaryImage:
          'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1100&q=85',
        challenge:
          'Menciptakan bahasa visual yang menyatukan 6 rilis vinyl berbeda dalam satu seri kolektor yang kohesif.',
        solution:
          'Mengembangkan ilustrasi gelombang akustik generatif yang dikombinasikan dengan die-cut sleeve khusus untuk menampilkan label tengah piringan.',
      },
      {
        id: 'studio-lokal-campaign',
        title: 'Studio Lokal Cultural Campaign',
        subtitle: 'Kampanye digital & konten editorial terpadu untuk ruang kreatif publik.',
        category: 'Social Media',
        year: '2025',
        client: 'Studio Lokal Bandung',
        role: 'Art Director',
        layoutWidth: 'standard',
        image:
          'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1100&q=85',
        secondaryImage:
          'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1100&q=85',
        challenge:
          'Mengomunikasikan jadwal program pameran, lokakarya, dan diskusi mingguan dengan sistem visual yang cepat diproduksi namun tetap ikonik.',
        solution:
          'Membangun sistem poster digital berbasis grid Swiss yang memungkinkan tim internal memperbarui konten dalam hitungan menit.',
      },
    ],
  },
  about: {
    kicker: '02. About & Philosophy',
    headingPrefix: 'Clarity Over Noise. Structure That Amplifies ',
    headingHighlight: 'Brand Meaning.',
    portraitUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85',
    portraitName: 'Rico Mustamin',
    portraitRole: 'Principal Graphic Designer',
    portraitEst: 'Est. 2018',
    bio: 'Berangkat dari prinsip International Typographic Style (Swiss Design), saya percaya desain grafis terbaik lahir dari keseimbangan antara grid yang disiplin, hierarki tipografi yang tegas, dan keberanian visual. Selama lebih dari 8 tahun, saya membantu brand lokal maupun global membangun sistem identitas yang relevan, fungsional, dan tak lekang waktu.',
    metrics: [
      {
        id: 'met-1',
        value: '8+',
        label: 'Years Experience',
        sublabel: 'Studio & Independent',
        highlight: true,
      },
      {
        id: 'met-2',
        value: '65+',
        label: 'Brand Identities',
        sublabel: 'Delivered Worldwide',
        highlight: false,
      },
      {
        id: 'met-3',
        value: '14',
        label: 'Design Awards',
        sublabel: 'Editorial Features',
        highlight: false,
      },
    ],
    clientsHeading: 'Selected Clients',
    clients: [
      { id: 'cli-1', name: 'Kopi Tuku Indonesia', scope: 'Packaging' },
      { id: 'cli-2', name: 'Monograph Publishing', scope: 'Editorial' },
      { id: 'cli-3', name: 'Kinetik Digital Labs', scope: 'Rebranding' },
      { id: 'cli-4', name: 'Arka Architecture', scope: 'Art Direction' },
    ],
    toolsHeading: 'Design Stack & Tools',
    tools: ['Inkscape', 'Canva', 'Adobe Photoshop', 'CapCut'],
  },
  services: {
    kicker: '03. Capabilities',
    headingPrefix: 'Design Disciplines & ',
    headingHighlight: 'Services.',
    description:
      'Pendekatan terstruktur dari riset strategi hingga eksekusi visual lintas medium cetak maupun digital. Klik setiap layanan untuk melihat detail deliverable.',
    ctaLabel: 'Discuss a Project',
    items: [
      {
        id: 'srv-1',
        title: 'Brand Identity & Strategy',
        summary: 'Membangun fondasi identitas visual yang distingtif dan konsisten.',
        description:
          'Perancangan sistem identitas komprehensif mulai dari arsitektur logo, pemilihan tipografi editorial, sistem warna, hingga panduan penggunaan merek (Brand Guidelines).',
        tags: ['Logo System', 'Visual Identity', 'Brand Book', 'Rebranding'],
        icon: 'identity',
      },
      {
        id: 'srv-2',
        title: 'Packaging & Print Editorial',
        summary: 'Desain kemasan taktil, buku seni, majalah, dan katalog pameran.',
        description:
          'Eksplorasi struktur kemasan, pemilihan material kertas, teknik cetak khusus (emboss, foil, spot UV), serta tata letak publikasi editorial dengan grid presisi tinggi.',
        tags: ['Retail Packaging', 'Editorial Layout', 'Print Production'],
        icon: 'editorial',
      },
      {
        id: 'srv-3',
        title: 'Art Direction & Visual Campaign',
        summary: 'Pengarahan artistik untuk peluncuran produk dan kampanye merek.',
        description:
          'Konsep visual menyeluruh mulai dari moodboard fotografi, set styling, ilustrasi kustom, hingga key visual untuk kampanye omnichannel.',
        tags: ['Campaign Key Visual', 'Photo Direction', 'Custom Illustration'],
        icon: 'direction',
      },
      {
        id: 'srv-4',
        title: 'Social Media & Motion System',
        summary: 'Sistem template modular dan aset gerak kinetik untuk platform digital.',
        description:
          'Sistem desain modular berbasis Figma dan animasi tipografi ringan di After Effects agar tim konten brand dapat bergerak cepat tanpa kehilangan kualitas estetika.',
        tags: ['Modular Templates', 'Kinetic Typography', 'Digital Toolkit'],
        icon: 'motion',
      },
    ],
  },
  priceList: {
    kicker: '04. Price List',
    headingPrefix: 'Logo Design ',
    headingHighlight: 'Price List.',
    description:
      'Pilihan paket perancangan identitas logo yang terstruktur untuk UMKM, bisnis berkembang, hingga kebutuhan branding perusahaan.',
    tiers: [
      {
        id: 'tier-basic',
        name: 'Basic',
        subtitle: 'Cocok untuk UMKM/Bisnis pemula',
        price: '350K',
        featured: false,
        featuredLabel: '',
        ctaLabel: 'Pilih Paket Basic',
        features: [
          { id: 'b-1', text: '1 Konsep Logo', included: true },
          { id: 'b-2', text: '2 kali revisi', included: true },
          { id: 'b-3', text: 'Format file: PNG, JPG', included: true },
          { id: 'b-4', text: 'Resolusi HD', included: true },
          { id: 'b-5', text: 'Pengerjaan: 2–3 hari', included: true },
          { id: 'b-6', text: 'Brand guideline', included: false },
          { id: 'b-7', text: 'Mockup', included: false },
        ],
      },
      {
        id: 'tier-advanced',
        name: 'Advanced',
        subtitle: 'Pilihan terfavorit untuk bisnismu',
        price: '650K',
        featured: true,
        featuredLabel: 'Pilihan Terfavorit',
        ctaLabel: 'Pilih Paket Advanced',
        features: [
          { id: 'a-1', text: '1 Konsep Logo', included: true },
          { id: 'a-2', text: '4 kali revisi', included: true },
          { id: 'a-3', text: 'Format file: PNG, JPG, PDF dan SVG', included: true },
          { id: 'a-4', text: 'Resolusi HD', included: true },
          { id: 'a-5', text: 'Pengerjaan: 3–5 hari', included: true },
          { id: 'a-6', text: 'Mockup', included: true },
          { id: 'a-7', text: 'Brand guideline', included: false },
        ],
      },
      {
        id: 'tier-premium',
        name: 'Premium',
        subtitle: 'Untuk kebutuhan profesional & branding perusahaan',
        price: '1000K',
        featured: false,
        featuredLabel: '',
        ctaLabel: 'Pilih Paket Premium',
        features: [
          { id: 'p-1', text: '2 Konsep Logo', included: true },
          { id: 'p-2', text: '6 kali revisi', included: true },
          { id: 'p-3', text: 'Format file: PNG, JPG, PDF dan SVG', included: true },
          { id: 'p-4', text: 'Pengerjaan: 4–7 hari', included: true },
          { id: 'p-5', text: 'Mockup', included: true },
          { id: 'p-6', text: 'Brand guideline', included: true },
          { id: 'p-7', text: 'Company Profile', included: true },
        ],
      },
    ],
    sosmedHeadingPrefix: 'Sosmed Design ',
    sosmedHeadingHighlight: 'Price List.',
    sosmedDescription:
      'Paket desain konten media sosial mulai dari kebutuhan harian hingga pengelolaan 30 feed bulanan lengkap dengan ide konten & template.',
    sosmedTiers: [
      {
        id: 'sosmed-lite',
        name: 'Paket Lite Sosmed',
        subtitle: 'Layanan Desain 3 Feed',
        price: 'Rp 120.000',
        featured: false,
        featuredLabel: '',
        ctaLabel: 'Pilih Paket Lite',
        icon: 'leaf',
        layout: 'row3',
        features: [
          { id: 'sl-1', text: '3 Feed Instagram (1x Promosi, 1x Edu, 1x Branding)', included: true },
          { id: 'sl-2', text: 'Format JPG / PNG', included: true },
          { id: 'sl-3', text: '1x Revisi (Minor)', included: true },
        ],
      },
      {
        id: 'sosmed-starter',
        name: 'Paket Starter',
        subtitle: 'Layanan Desain 6 Feed',
        price: 'Rp 199.000',
        featured: false,
        featuredLabel: '',
        ctaLabel: 'Pilih Paket Starter',
        icon: 'send',
        layout: 'row3',
        features: [
          { id: 'ss-1', text: '6 desain feed campuran edukasi, promosi, interaksi', included: true },
          { id: 'ss-2', text: 'File JPG / PNG', included: true },
          { id: 'ss-3', text: '2x Revisi (Minor)', included: true },
        ],
      },
      {
        id: 'sosmed-pro',
        name: 'Paket Pro Sosmed',
        subtitle: 'Layanan Desain 12 Feed',
        price: 'Rp 350.000',
        featured: false,
        featuredLabel: 'Populer',
        ctaLabel: 'Pilih Paket Pro',
        icon: 'crown',
        layout: 'row3',
        features: [
          { id: 'sp-1', text: '12 desain feed campuran edukasi, promosi, interaksi dll.', included: true },
          { id: 'sp-2', text: 'File JPG / PNG', included: true },
          { id: 'sp-3', text: '2x Revisi (Minor)', included: true },
        ],
      },
      {
        id: 'sosmed-promo',
        name: 'Paket Promo',
        subtitle: 'Layanan Desain 30 Feed / Bulan',
        price: 'Rp 499.000',
        featured: false,
        featuredLabel: 'Hemat Bulanan',
        ctaLabel: 'Pilih Paket Promo',
        icon: 'megaphone',
        layout: 'row2',
        features: [
          { id: 'sm-1', text: '30 Desain Feed campuran edukasi, interaksi, produk, dll.', included: true },
          { id: 'sm-2', text: 'Free Ide Konten', included: true },
          { id: 'sm-3', text: 'Konten Plan Per Minggu', included: true },
          { id: 'sm-4', text: 'File JPG / PNG', included: true },
          { id: 'sm-5', text: '5x Revisi Selama Bulan Berjalan (Minor)', included: true },
        ],
      },
      {
        id: 'sosmed-building',
        name: 'Paket Building',
        subtitle: 'Layanan Desain 30 Feed / Bulan',
        price: 'Rp 750.000',
        featured: true,
        featuredLabel: 'Pilihan Terlengkap',
        ctaLabel: 'Pilih Paket Building',
        icon: 'chart',
        layout: 'row2',
        features: [
          { id: 'sb-1', text: '30 Desain Feed (1/hari) campuran edukasi, interaksi, produk, dll.', included: true },
          { id: 'sb-2', text: '8 Desain Story', included: true },
          { id: 'sb-3', text: 'Konten Plan Per Minggu', included: true },
          { id: 'sb-4', text: 'File JPG / PNG Template Canva', included: true },
          { id: 'sb-5', text: '5x Revisi Selama Bulan Berjalan (Minor)', included: true },
        ],
      },
    ],
  },
  contact: {
    kicker: '05. Initiate Collaboration',
    responseNote: 'Response Time · Under 24 Hours',
    headingPrefix: "Have a project in mind? Let's build something ",
    headingHighlight: 'iconic.',
    description:
      'Terbuka untuk proyek Brand Identity, Packaging, Art Direction, maupun kolaborasi kreatif jangka panjang. Salin email di bawah untuk memulai diskusi.',
    emailLabel: 'Direct Electronic Mail',
    email: 'ricodesign98@gmail.com',
    copyrightText: '© 2026 All Rights Reserved.',
    socialLinks: [
      { id: 'soc-1', label: 'Instagram', url: 'https://instagram.com' },
      { id: 'soc-2', label: 'LinkedIn', url: 'https://linkedin.com' },
      { id: 'soc-3', label: 'Behance', url: 'https://behance.net' },
    ],
  },
  theme: {
    accentColor: '#0047FF',
    backgroundColor: '#F8F8F8',
    showGridPattern: true,
  },
};
