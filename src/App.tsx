import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  Copy,
  Crown,
  Leaf,
  Megaphone,
  Menu,
  Pencil,
  Plus,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { EditableText } from './components/EditableText';
import { EditorBar } from './components/EditorBar';
import { EditorDrawer } from './components/EditorDrawer';
import { ServiceIcon } from './components/PortfolioIcons';
import { ResilientImage } from './components/ResilientImage';
import { DEFAULT_PORTFOLIO_DATA } from './data/defaultPortfolio';
import { EditorTab, PortfolioData, PriceTierItem, ProjectItem, SosmedIconType } from './types/portfolio';
import { generateStandaloneHtml } from './utils/exportHtml';
import { getToolBadgeMeta } from './utils/toolStack';

const STORAGE_KEY = 'rico_mustamin_editable_portfolio_v1';
const MIGRATION_KEY_NO_ILLUSTRATION = 'rico_mustamin_removed_illustration_v1';

function loadInitialPortfolio(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    const navCta =
      !parsed.navCtaLabel || parsed.navCtaLabel === "Let's Talk"
        ? DEFAULT_PORTFOLIO_DATA.navCtaLabel
        : parsed.navCtaLabel;
    const mergedHero = { ...DEFAULT_PORTFOLIO_DATA.hero, ...(parsed.hero || {}) };
    if (mergedHero.ctaLabel === 'View Selected Works' || mergedHero.ctaLabel === 'VIEW WORK') {
      mergedHero.ctaLabel = DEFAULT_PORTFOLIO_DATA.hero.ctaLabel;
    }
    if (mergedHero.headlinePrefix === 'Crafting Visual Identities That ') {
      mergedHero.headlinePrefix = DEFAULT_PORTFOLIO_DATA.hero.headlinePrefix;
    }
    if (
      mergedHero.headlineHighlight === 'Speak Louder.' ||
      mergedHero.headlineHighlight === 'Ideas that connect.'
    ) {
      mergedHero.headlineHighlight = DEFAULT_PORTFOLIO_DATA.hero.headlineHighlight;
    }
    if (mergedHero.availabilityText === 'Available for Freelance & Studio Collaborations') {
      mergedHero.availabilityText = DEFAULT_PORTFOLIO_DATA.hero.availabilityText;
    }
    if (mergedHero.heroDisplayWord === 'CREATE') {
      mergedHero.heroDisplayWord = DEFAULT_PORTFOLIO_DATA.hero.heroDisplayWord;
    }
    if (mergedHero.heroTrustCount === '+12') {
      mergedHero.heroTrustCount = DEFAULT_PORTFOLIO_DATA.hero.heroTrustCount;
    }

    let mergedWork = { ...DEFAULT_PORTFOLIO_DATA.work, ...(parsed.work || {}) };
    if (!localStorage.getItem(MIGRATION_KEY_NO_ILLUSTRATION)) {
      mergedWork = {
        ...mergedWork,
        categories: mergedWork.categories.filter((c) => c !== 'Illustration'),
        projects: mergedWork.projects.map((p) =>
          p.category === 'Illustration' ? { ...p, category: 'Branding' } : p
        ),
      };
      localStorage.setItem(MIGRATION_KEY_NO_ILLUSTRATION, '1');
    }

    const parsedPriceList: Partial<PortfolioData['priceList']> = parsed.priceList || {};
    const mergedPriceList = {
      ...DEFAULT_PORTFOLIO_DATA.priceList,
      ...parsedPriceList,
      tiers: parsedPriceList.tiers?.length
        ? parsedPriceList.tiers
        : DEFAULT_PORTFOLIO_DATA.priceList.tiers,
      sosmedTiers: parsedPriceList.sosmedTiers?.length
        ? parsedPriceList.sosmedTiers
        : DEFAULT_PORTFOLIO_DATA.priceList.sosmedTiers,
    };

    return {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      navCtaLabel: navCta,
      whatsappNumber: parsed.whatsappNumber || DEFAULT_PORTFOLIO_DATA.whatsappNumber,
      hero: mergedHero,
      work: mergedWork,
      about: { ...DEFAULT_PORTFOLIO_DATA.about, ...(parsed.about || {}) },
      services: { ...DEFAULT_PORTFOLIO_DATA.services, ...(parsed.services || {}) },
      priceList: mergedPriceList,
      contact: { ...DEFAULT_PORTFOLIO_DATA.contact, ...(parsed.contact || {}) },
      theme: { ...DEFAULT_PORTFOLIO_DATA.theme, ...(parsed.theme || {}) },
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => loadInitialPortfolio());
  const [history, setHistory] = useState<PortfolioData[]>([]);
  const [redoStack, setRedoStack] = useState<PortfolioData[]>([]);
  const [isEditing, setIsEditing] = useState<boolean>(true);
  const [inspectorOpen, setInspectorOpen] = useState<boolean>(false);
  const [inspectorTab, setInspectorTab] = useState<EditorTab>('hero');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    () => loadInitialPortfolio().work.projects[0]?.id || null
  );

  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [priceTab, setPriceTab] = useState<'all' | 'logo' | 'sosmed'>('all');
  const [activeModalProjectId, setActiveModalProjectId] = useState<string | null>(null);
  const [openServiceId, setOpenServiceId] = useState<string>(
    () => DEFAULT_PORTFOLIO_DATA.services.items[0]?.id || ''
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [saveStatus, setSaveStatus] = useState<string>('Saved locally');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState<boolean>(false);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setSaveStatus('Saved locally');
    } catch {
      setSaveStatus('Storage limit reached');
    }
  }, [data]);

  const updateData = useCallback((next: PortfolioData) => {
    setData((prev) => {
      setHistory((h) => [...h.slice(-24), prev]);
      setRedoStack([]);
      return next;
    });
  }, []);

  const handleUndo = useCallback(() => {
    setHistory((prevHistory) => {
      if (prevHistory.length === 0) return prevHistory;
      const previous = prevHistory[prevHistory.length - 1];
      setData((current) => {
        setRedoStack((r) => [current, ...r.slice(0, 24)]);
        return previous;
      });
      return prevHistory.slice(0, -1);
    });
  }, []);

  const handleRedo = useCallback(() => {
    setRedoStack((prevRedo) => {
      if (prevRedo.length === 0) return prevRedo;
      const next = prevRedo[0];
      setData((current) => {
        setHistory((h) => [...h.slice(-24), current]);
        return next;
      });
      return prevRedo.slice(1);
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTextField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !isTextField) {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y' && !isTextField) {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  const openInspectorSection = (tab: EditorTab, projectId?: string) => {
    setInspectorTab(tab);
    if (projectId) setSelectedProjectId(projectId);
    setInspectorOpen(true);
  };

  const handleCopyEmail = () => {
    const email = data.contact.email;
    const textArea = document.createElement('textarea');
    textArea.value = email;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
    } catch {
      if (navigator.clipboard) navigator.clipboard.writeText(email);
    }
    document.body.removeChild(textArea);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleExportHtml = () => {
    const html = generateStandaloneHtml(data);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.brandName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'portfolio'}.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('File HTML portofolio berhasil diunduh.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON berhasil diunduh.');
  };

  const handleImportJson = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string) as Partial<PortfolioData>;
        if (!parsed.hero || !parsed.work) {
          showToast('Format file JSON tidak sesuai.');
          return;
        }
        updateData({
          ...DEFAULT_PORTFOLIO_DATA,
          ...parsed,
          hero: { ...DEFAULT_PORTFOLIO_DATA.hero, ...parsed.hero },
          work: { ...DEFAULT_PORTFOLIO_DATA.work, ...parsed.work },
          about: { ...DEFAULT_PORTFOLIO_DATA.about, ...(parsed.about || {}) },
          services: { ...DEFAULT_PORTFOLIO_DATA.services, ...(parsed.services || {}) },
          priceList: { ...DEFAULT_PORTFOLIO_DATA.priceList, ...(parsed.priceList || {}) },
          contact: { ...DEFAULT_PORTFOLIO_DATA.contact, ...(parsed.contact || {}) },
          theme: { ...DEFAULT_PORTFOLIO_DATA.theme, ...(parsed.theme || {}) },
        });
        showToast('Data portofolio berhasil dipulihkan dari JSON.');
      } catch {
        showToast('Gagal membaca file JSON.');
      }
    };
    reader.readAsText(file);
  };

  const handleConfirmReset = () => {
    updateData(DEFAULT_PORTFOLIO_DATA);
    setSelectedProjectId(DEFAULT_PORTFOLIO_DATA.work.projects[0]?.id || null);
    setConfirmResetOpen(false);
    showToast('Portofolio dikembalikan ke versi awal.');
  };

  const handleAddQuickProject = () => {
    const newId = `project-${Date.now()}`;
    const newProject: ProjectItem = {
      id: newId,
      title: 'New Case Study',
      subtitle: 'Klik untuk mengedit deskripsi singkat atau unggah gambar proyek Anda.',
      category: data.work.categories[0] || 'Branding',
      year: String(new Date().getFullYear()),
      client: 'Client Name',
      role: 'Graphic Designer & Art Director',
      layoutWidth: 'standard',
      image:
        'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=85',
      secondaryImage:
        'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=85',
      challenge: 'Deskripsikan tantangan proyek desain di sini.',
      solution: 'Deskripsikan pendekatan desain serta hasil yang dicapai.',
    };
    updateData({
      ...data,
      work: {
        ...data.work,
        projects: [newProject, ...data.work.projects],
      },
    });
    setActiveFilter('all');
    openInspectorSection('work', newId);
  };

  const allTabProjects = data.work.categories.flatMap((cat) =>
    data.work.projects.filter((p) => p.category === cat).slice(0, 2)
  );

  const filteredProjects =
    activeFilter === 'all'
      ? allTabProjects
      : data.work.projects.filter((p) => p.category === activeFilter);

  const activeModalProject =
    data.work.projects.find((p) => p.id === activeModalProjectId) || null;

  const themeVars = {
    '--swiss-accent': data.theme.accentColor,
    '--swiss-bg': data.theme.backgroundColor,
  } as React.CSSProperties;

  return (
    <div
      style={{ ...themeVars, backgroundColor: data.theme.backgroundColor }}
      className="min-h-screen text-[#111111] selection:bg-[var(--swiss-accent)] selection:text-white pb-24"
    >
      <main>
        {/* Edit Mode Workspace Tip Bar */}
        {isEditing && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
            <div className="bg-white border border-[#E2E2E2] rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-[#555555]">
                <Pencil className="w-3.5 h-3.5 text-[var(--swiss-accent)] shrink-0" />
                <span>
                  <strong className="text-[#111111]">Edit Mode aktif:</strong> Klik teks mana saja untuk mengedit langsung, atau buka{' '}
                  <button
                    type="button"
                    onClick={() => openInspectorSection('hero')}
                    className="font-semibold text-[var(--swiss-accent)] underline cursor-pointer"
                  >
                    Inspector
                  </button>{' '}
                  untuk tambah proyek, unggah foto, & atur tema.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="text-xs font-semibold text-[#111111] hover:text-[var(--swiss-accent)] whitespace-nowrap cursor-pointer"
              >
                Switch to Preview
              </button>
            </div>
          </div>
        )}

        {/* =========================================================
            1 & 2. FRONT PAGE HERO + TOP MENU (WHITE TO BLUE GRADIENT)
        ========================================================== */}
        <section
          className={`relative ${
            data.theme.showGridPattern ? 'swiss-grid-bg' : ''
          } pt-4 pb-10 sm:pt-6 sm:pb-14`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              style={{
                background: `linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 28%, color-mix(in srgb, ${data.theme.accentColor} 22%, #FFFFFF) 52%, ${data.theme.accentColor} 82%, #00238F 100%)`,
              }}
              className="relative rounded-[2rem] border border-[#E2E8F5] overflow-hidden shadow-[0_28px_70px_-24px_rgba(0,45,160,0.32)] min-h-[600px] lg:min-h-[640px] flex flex-col justify-between"
            >
              {/* Subtle Atmospheric Side Blue Glows & Architectural Vertical Hairlines */}
              <div
                aria-hidden="true"
                style={{
                  backgroundImage: `linear-gradient(to right, color-mix(in srgb, ${data.theme.accentColor} 8%, transparent) 1px, transparent 1px)`,
                  backgroundSize: '88px 100%',
                }}
                className="pointer-events-none absolute inset-0 opacity-60"
              />
              <div
                aria-hidden="true"
                style={{ backgroundColor: data.theme.accentColor }}
                className="pointer-events-none absolute top-[22%] -left-24 w-80 h-80 rounded-full opacity-25 blur-[90px]"
              />
              <div
                aria-hidden="true"
                style={{ backgroundColor: data.theme.accentColor }}
                className="pointer-events-none absolute top-[20%] -right-24 w-80 h-80 rounded-full opacity-25 blur-[90px]"
              />

              {/* Top 3-Zone Navigation Bar (Clean White Header Zone) */}
              <header className="relative z-30 px-5 sm:px-8 lg:px-10 pt-5 sm:pt-6 flex items-center justify-between gap-4">
                {/* Left Brand Mark */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2.5 text-[#111111] font-display font-extrabold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0"
                >
                  <span
                    style={{
                      background: `linear-gradient(135deg, #3B82F6 0%, ${data.theme.accentColor} 100%)`,
                    }}
                    className="w-8 h-8 rounded-lg text-white flex items-center justify-center shadow-sm shrink-0"
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
                    </svg>
                  </span>
                  <EditableText
                    value={data.brandName}
                    onChange={(val) => updateData({ ...data, brandName: val })}
                    isEditing={isEditing}
                  />
                </a>

                {/* Center Nav Links */}
                <nav className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium text-[#555555]">
                  <a
                    href="#"
                    className="font-semibold text-[var(--swiss-accent)] border-b-2 border-[var(--swiss-accent)] pb-0.5 whitespace-nowrap shrink-0"
                  >
                    Home
                  </a>
                  <a
                    href="#work"
                    className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
                  >
                    Work
                  </a>
                  <a
                    href="#about"
                    className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
                  >
                    About
                  </a>
                  <a
                    href="#services"
                    className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
                  >
                    Services
                  </a>
                  <a
                    href="#pricelist"
                    className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
                  >
                    Price List
                  </a>
                  <a
                    href="#contact"
                    className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
                  >
                    Contact
                  </a>
                </nav>

                {/* Right Blue Pill WhatsApp CTA + Mobile Toggle */}
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`https://wa.me/${data.whatsappNumber.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background: `linear-gradient(135deg, #2563EB 0%, ${data.theme.accentColor} 100%)`,
                    }}
                    className="inline-flex items-center gap-2.5 text-white text-xs sm:text-sm font-semibold pl-4 pr-1.5 py-1.5 rounded-full shadow-[0_10px_24px_rgba(0,71,255,0.28)] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                  >
                    <span className="hidden sm:inline">
                      <EditableText
                        value={data.navCtaLabel}
                        onChange={(val) => updateData({ ...data, navCtaLabel: val })}
                        isEditing={isEditing}
                        darkSurface
                      />
                    </span>
                    <span className="sm:hidden">WhatsApp</span>
                    <span className="w-7 h-7 rounded-full bg-white text-[var(--swiss-accent)] flex items-center justify-center shrink-0 shadow-xs">
                      <svg
                        className="w-3.5 h-3.5 shrink-0"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.328-.141.641.172.313.781 1.297 1.688 2.109 1.156 1.031 2.141 1.359 2.453 1.516.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
                      </svg>
                    </span>
                  </a>

                  <button
                    type="button"
                    aria-label="Toggle Menu"
                    onClick={() => setMobileMenuOpen((v) => !v)}
                    className="lg:hidden w-9 h-9 rounded-full bg-white border border-[#E2E2E2] text-[#111111] flex items-center justify-center shadow-sm cursor-pointer"
                  >
                    {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                  </button>
                </div>
              </header>

              {/* Mobile Drawer */}
              {mobileMenuOpen && (
                <div className="lg:hidden relative z-40 mx-4 sm:mx-6 mt-3 bg-white rounded-2xl p-5 shadow-xl border border-[#E2E2E2]">
                  <nav className="flex flex-col space-y-3 font-display font-bold text-base text-[#111111]">
                    <a
                      href="#work"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-1.5 border-b border-[#E2E2E2]/60 flex justify-between items-center"
                    >
                      <span>Work</span>
                      <span className="text-xs font-mono font-normal text-[#555555]">01</span>
                    </a>
                    <a
                      href="#about"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-1.5 border-b border-[#E2E2E2]/60 flex justify-between items-center"
                    >
                      <span>About</span>
                      <span className="text-xs font-mono font-normal text-[#555555]">02</span>
                    </a>
                    <a
                      href="#services"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-1.5 border-b border-[#E2E2E2]/60 flex justify-between items-center"
                    >
                      <span>Services</span>
                      <span className="text-xs font-mono font-normal text-[#555555]">03</span>
                    </a>
                    <a
                      href="#pricelist"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-1.5 border-b border-[#E2E2E2]/60 flex justify-between items-center"
                    >
                      <span>Price List</span>
                      <span className="text-xs font-mono font-normal text-[#555555]">04</span>
                    </a>
                    <a
                      href="#contact"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-1.5 flex justify-between items-center"
                    >
                      <span>Contact</span>
                      <span className="text-xs font-mono font-normal text-[#555555]">05</span>
                    </a>
                  </nav>
                </div>
              )}

              {/* Center Stage: Giant Fading Name Behind Centered Blue-Glow Portrait */}
              <div className="relative flex-1 flex flex-col justify-end pt-6 sm:pt-10 lg:pt-0">
                {/* Giant Background Name Text */}
                <div className="relative lg:absolute lg:inset-x-0 lg:top-[22%] z-10 flex items-center justify-center px-4 pointer-events-auto">
                  <div
                    style={{
                      WebkitMaskImage:
                        'linear-gradient(90deg, rgba(0,0,0,0.18) 0%, #000 18%, #000 82%, rgba(0,0,0,0.18) 100%)',
                      maskImage:
                        'linear-gradient(90deg, rgba(0,0,0,0.18) 0%, #000 18%, #000 82%, rgba(0,0,0,0.18) 100%)',
                    }}
                    className="w-full text-center"
                  >
                    <p className="font-display font-bold tracking-[-0.04em] leading-none text-[2.85rem] sm:text-[5rem] md:text-[6.4rem] lg:text-[7.5rem] xl:text-[8.6rem] whitespace-nowrap select-text opacity-85">
                      <EditableText
                        value={data.hero.heroDisplayWord}
                        onChange={(val) =>
                          updateData({
                            ...data,
                            hero: { ...data.hero, heroDisplayWord: val },
                          })
                        }
                        isEditing={isEditing}
                        className="text-[var(--swiss-accent)]"
                      />
                    </p>
                  </div>
                </div>

                {/* Centered Portrait (Frameless + Blue Glow + Seamless Bottom Fade) */}
                <div className="relative z-20 mx-auto w-[260px] sm:w-[320px] lg:w-[370px] h-[280px] sm:h-[360px] lg:h-[455px] -mt-6 sm:-mt-10 lg:mt-6 flex items-end justify-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 bottom-8 top-8 rounded-full bg-[#3B82F6]/45 blur-[48px]"
                  />
                  <ResilientImage
                    src={data.hero.heroPhotoUrl}
                    alt={`${data.hero.heroPhotoCaption} — ${data.hero.heroPhotoSubcaption}`}
                    fallbackTitle={data.hero.heroPhotoCaption}
                    className="hero-glow-portrait relative z-10 w-full h-full object-contain object-bottom"
                    isEditing={isEditing}
                    transparentBg
                    allowOverflow
                    onImageChange={(url) =>
                      updateData({
                        ...data,
                        hero: { ...data.hero, heroPhotoUrl: url },
                      })
                    }
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      background:
                        'linear-gradient(180deg, transparent 0%, rgba(0, 42, 168, 0.88) 100%)',
                    }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-20"
                  />
                </div>

                {/* Bottom Overlay Row: Left White Headline & Right Action + Stars + Bio */}
                <div className="relative lg:absolute lg:inset-x-0 lg:bottom-0 z-30 px-5 sm:px-8 lg:px-10 pb-7 sm:pb-9 pt-4 lg:pt-0 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  {/* Bottom-Left White Headline */}
                  <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] tracking-[-0.025em] text-white max-w-[330px]">
                    <EditableText
                      value={data.hero.headlinePrefix}
                      onChange={(val) =>
                        updateData({
                          ...data,
                          hero: { ...data.hero, headlinePrefix: val },
                        })
                      }
                      isEditing={isEditing}
                      darkSurface
                    />
                    <EditableText
                      value={data.hero.headlineHighlight}
                      onChange={(val) =>
                        updateData({
                          ...data,
                          hero: { ...data.hero, headlineHighlight: val },
                        })
                      }
                      isEditing={isEditing}
                      darkSurface
                    />
                  </h1>

                  {/* Bottom-Right Pill CTA + Stars + Short Bio */}
                  <div className="max-w-[340px] space-y-3.5">
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href="#work"
                        className="inline-flex items-center gap-3 bg-white hover:bg-[#111111] text-[#111111] hover:text-white font-semibold text-xs sm:text-sm pl-4 pr-1.5 py-1.5 rounded-full shadow-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <EditableText
                          value={data.hero.ctaLabel}
                          onChange={(val) =>
                            updateData({ ...data, hero: { ...data.hero, ctaLabel: val } })
                          }
                          isEditing={isEditing}
                        />
                        <span
                          style={{
                            background: `linear-gradient(135deg, #3B82F6 0%, ${data.theme.accentColor} 100%)`,
                          }}
                          className="w-7 h-7 rounded-full text-white flex items-center justify-center shrink-0"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </a>

                      <div className="flex items-center gap-1.5 text-white">
                        <div className="flex items-center gap-0.5 text-amber-300 text-sm leading-none" aria-hidden="true">
                          <span>★</span>
                          <span>★</span>
                          <span>★</span>
                          <span>★</span>
                          <span>★</span>
                        </div>
                        <EditableText
                          value={data.hero.heroTrustCount}
                          onChange={(val) =>
                            updateData({
                              ...data,
                              hero: { ...data.hero, heroTrustCount: val },
                            })
                          }
                          isEditing={isEditing}
                          darkSurface
                          className="font-display font-bold text-sm tabular-nums"
                        />
                      </div>
                    </div>

                    <p className="text-xs sm:text-[13px] text-white/90 leading-relaxed">
                      <EditableText
                        value={data.hero.bioPrefix}
                        onChange={(val) =>
                          updateData({ ...data, hero: { ...data.hero, bioPrefix: val } })
                        }
                        isEditing={isEditing}
                        darkSurface
                      />
                      <EditableText
                        value={data.hero.bioName}
                        onChange={(val) =>
                          updateData({ ...data, hero: { ...data.hero, bioName: val } })
                        }
                        isEditing={isEditing}
                        darkSurface
                        className="font-semibold text-white"
                      />
                      <EditableText
                        value={data.hero.bioSuffix}
                        onChange={(val) =>
                          updateData({ ...data, hero: { ...data.hero, bioSuffix: val } })
                        }
                        isEditing={isEditing}
                        darkSurface
                        multiline
                      />
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================
            3. SELECTED WORKS (INTERACTIVE BENTO GRID)
        ========================================================== */}
        <section
          id="work"
          style={{
            background: `linear-gradient(180deg, #FFFFFF 0%, #F4F7FF 62%, color-mix(in srgb, ${data.theme.accentColor} 14%, #FFFFFF) 100%)`,
          }}
          className="relative py-16 sm:py-24 border-t border-[#DCE7FF]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <EditableText
                  as="span"
                  value={data.work.kicker}
                  onChange={(val) =>
                    updateData({ ...data, work: { ...data.work, kicker: val } })
                  }
                  isEditing={isEditing}
                  className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--swiss-accent)] block mb-3"
                />
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#111111]">
                  <EditableText
                    value={data.work.headingPrefix}
                    onChange={(val) =>
                      updateData({ ...data, work: { ...data.work, headingPrefix: val } })
                    }
                    isEditing={isEditing}
                  />
                  <EditableText
                    value={data.work.headingHighlight}
                    onChange={(val) =>
                      updateData({
                        ...data,
                        work: { ...data.work, headingHighlight: val },
                      })
                    }
                    isEditing={isEditing}
                    className="text-[var(--swiss-accent)]"
                  />
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Interactive Filter Controls */}
                <div className="inline-flex flex-wrap items-center gap-1 bg-white/90 p-1.5 rounded-full border border-[#DCE7FF] shadow-xs">
                  <button
                    type="button"
                    onClick={() => setActiveFilter('all')}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                      activeFilter === 'all'
                        ? 'bg-[var(--swiss-accent)] text-white shadow-xs'
                        : 'text-[#555555] hover:text-[#111111]'
                    }`}
                  >
                    All ({String(allTabProjects.length).padStart(2, '0')})
                  </button>
                  {data.work.categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveFilter(cat)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeFilter === cat
                          ? 'bg-[var(--swiss-accent)] text-white shadow-xs'
                          : 'text-[#555555] hover:text-[#111111]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {isEditing && (
                  <button
                    type="button"
                    onClick={handleAddQuickProject}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[var(--swiss-accent)] text-white text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Project</span>
                  </button>
                )}
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="bg-white border border-[#DCE7FF] rounded-2xl p-12 text-center">
                <p className="font-display font-bold text-lg text-[#111111]">
                  Belum ada proyek di kategori "{activeFilter}".
                </p>
                <p className="text-sm text-[#555555] mt-1">
                  Tambahkan proyek baru atau pilih kategori lain.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
                {filteredProjects.map((project, idx) => {
                  const pairStart = Math.floor(idx / 2) * 2;
                  const firstInPair = filteredProjects[pairStart];
                  const secondInPair = filteredProjects[pairStart + 1];
                  const hasMixedPairWidths =
                    activeFilter === 'all' &&
                    Boolean(firstInPair && secondInPair) &&
                    firstInPair.layoutWidth !== secondInPair.layoutWidth;

                  const colSpan = hasMixedPairWidths
                    ? project.layoutWidth === 'wide'
                      ? 'md:col-span-7'
                      : 'md:col-span-5'
                    : 'md:col-span-6';
                  const aspectClass = hasMixedPairWidths
                    ? project.layoutWidth === 'wide'
                      ? 'aspect-[16/11]'
                      : 'aspect-[4/4]'
                    : 'aspect-[16/11]';

                  return (
                    <article
                      key={project.id}
                      onClick={() => setActiveModalProjectId(project.id)}
                      className={`project-card group relative bg-white border border-[#DCE7FF] rounded-2xl overflow-hidden cursor-pointer hover:border-[var(--swiss-accent)] hover:shadow-[0_18px_40px_-16px_rgba(0,71,255,0.22)] transition-all ${colSpan}`}
                    >
                      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#F4F7FF]`}>
                        <ResilientImage
                          src={project.image}
                          alt={project.title}
                          fallbackTitle={project.title}
                          className="w-full h-full object-cover"
                          isEditing={isEditing}
                          onImageChange={(url) =>
                            updateData({
                              ...data,
                              work: {
                                ...data.work,
                                projects: data.work.projects.map((p) =>
                                  p.id === project.id ? { ...p, image: url } : p
                                ),
                              },
                            })
                          }
                        />

                        {/* Hover Scrim Overlay */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 sm:p-8">
                          <div className="flex items-center gap-2 text-xs font-mono text-white/80 mb-1 tabular-nums">
                            <span>{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.year}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.client}</span>
                          </div>
                          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
                            {project.title}
                          </h3>
                        </div>

                        {/* Edit Mode Quick Actions */}
                        {isEditing && (
                          <div
                            className="absolute top-3 left-3 z-20 flex items-center gap-1.5"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => openInspectorSection('work', project.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/95 hover:bg-[var(--swiss-accent)] hover:text-white text-[#111111] border border-[#E2E2E2] text-xs font-semibold shadow-sm transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                updateData({
                                  ...data,
                                  work: {
                                    ...data.work,
                                    projects: data.work.projects.filter(
                                      (p) => p.id !== project.id
                                    ),
                                  },
                                });
                                showToast(`"${project.title}" dihapus.`);
                              }}
                              aria-label={`Delete ${project.title}`}
                              className="p-1.5 rounded-lg bg-white/95 hover:bg-rose-600 hover:text-white text-[#111111] border border-[#E2E2E2] shadow-sm transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Card Footer Strip (Zero-pill clean metadata) */}
                      <div className="px-6 py-4 flex items-center justify-between gap-4 bg-white border-t border-[#E2E2E2]/70">
                        <div className="min-w-0 flex-1">
                          <EditableText
                            as="h3"
                            value={project.title}
                            onChange={(val) =>
                              updateData({
                                ...data,
                                work: {
                                  ...data.work,
                                  projects: data.work.projects.map((p) =>
                                    p.id === project.id ? { ...p, title: val } : p
                                  ),
                                },
                              })
                            }
                            isEditing={isEditing}
                            className="font-display font-bold text-base sm:text-lg text-[#111111] group-hover:text-[var(--swiss-accent)] transition-colors block truncate"
                          />
                          <EditableText
                            as="p"
                            value={project.subtitle}
                            onChange={(val) =>
                              updateData({
                                ...data,
                                work: {
                                  ...data.work,
                                  projects: data.work.projects.map((p) =>
                                    p.id === project.id ? { ...p, subtitle: val } : p
                                  ),
                                },
                              })
                            }
                            isEditing={isEditing}
                            className="text-xs text-[#555555] mt-0.5 block truncate"
                          />
                        </div>
                        <div className="flex items-center gap-2 text-xs text-[#555555] shrink-0 whitespace-nowrap tabular-nums">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono font-semibold text-[#111111]">
                            {project.year}
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* =========================================================
            4. ABOUT, METRICS & EXPERIENCE (MATCHING HERO WHITE-TO-BLUE GRADIENT & PORTRAIT)
        ========================================================== */}
        <section
          id="about"
          style={{
            background: `linear-gradient(180deg, color-mix(in srgb, ${data.theme.accentColor} 14%, #FFFFFF) 0%, #F4F7FF 50%, color-mix(in srgb, ${data.theme.accentColor} 14%, #FFFFFF) 100%)`,
          }}
          className="py-16 sm:py-24 border-t border-[#DCE7FF]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              style={{
                background: `linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 24%, color-mix(in srgb, ${data.theme.accentColor} 24%, #FFFFFF) 50%, ${data.theme.accentColor} 82%, #00238F 100%)`,
              }}
              className="relative rounded-[2rem] border border-[#DCE7FF] p-5 sm:p-8 lg:p-12 overflow-hidden shadow-[0_28px_70px_-24px_rgba(0,45,160,0.32)]"
            >
              {/* Subtle Vertical Architectural Hairlines & Side Blue Glows matching Hero */}
              <div
                aria-hidden="true"
                style={{
                  backgroundImage: `linear-gradient(to right, color-mix(in srgb, ${data.theme.accentColor} 8%, transparent) 1px, transparent 1px)`,
                  backgroundSize: '88px 100%',
                }}
                className="pointer-events-none absolute inset-0 opacity-60"
              />
              <div
                aria-hidden="true"
                style={{ backgroundColor: data.theme.accentColor }}
                className="pointer-events-none absolute top-[22%] -left-24 w-80 h-80 rounded-full opacity-25 blur-[90px]"
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Left: Vertically Centered Blue-Glow Portrait matching Front Page */}
                <div className="lg:col-span-5 relative flex flex-col items-center justify-center py-2">
                  <div
                    style={{
                      WebkitMaskImage:
                        'linear-gradient(180deg, #000 0%, #000 78%, transparent 100%)',
                      maskImage:
                        'linear-gradient(180deg, #000 0%, #000 78%, transparent 100%)',
                    }}
                    className="relative z-20 mx-auto w-[260px] sm:w-[320px] lg:w-[340px] h-[300px] sm:h-[360px] lg:h-[400px] flex items-end justify-center"
                  >
                    <ResilientImage
                      src={
                        data.about.portraitUrl ===
                          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85' &&
                        data.hero.heroPhotoUrl !==
                          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85'
                          ? data.hero.heroPhotoUrl
                          : data.about.portraitUrl
                      }
                      alt={`${data.about.portraitName} — Graphic Designer Portrait`}
                      fallbackTitle={data.about.portraitName}
                      className="relative z-10 w-full h-full object-contain object-bottom"
                      isEditing={isEditing}
                      transparentBg
                      allowOverflow
                      onImageChange={(url) =>
                        updateData({
                          ...data,
                          about: { ...data.about, portraitUrl: url },
                        })
                      }
                    />
                  </div>

                  <div className="relative z-30 w-full max-w-[340px] mt-3 pt-4 border-t border-white/25 flex items-center justify-between gap-3 text-white">
                    <div className="min-w-0">
                      <EditableText
                        as="p"
                        value={data.about.portraitName}
                        onChange={(val) =>
                          updateData({
                            ...data,
                            about: { ...data.about, portraitName: val },
                          })
                        }
                        isEditing={isEditing}
                        darkSurface
                        className="font-display font-bold text-sm text-white block"
                      />
                      <EditableText
                        as="p"
                        value={data.about.portraitRole}
                        onChange={(val) =>
                          updateData({
                            ...data,
                            about: { ...data.about, portraitRole: val },
                          })
                        }
                        isEditing={isEditing}
                        darkSurface
                        className="text-xs text-white/80 block"
                      />
                    </div>
                    <EditableText
                      value={data.about.portraitEst}
                      onChange={(val) =>
                        updateData({
                          ...data,
                          about: { ...data.about, portraitEst: val },
                        })
                      }
                      isEditing={isEditing}
                      darkSurface
                      className="font-mono text-xs font-semibold text-white/95 shrink-0"
                    />
                  </div>
                </div>

                {/* Right: Crisp White Architectural Panel on Blue Gradient */}
                <div className="lg:col-span-7 bg-white/95 backdrop-blur-sm border border-[#E2E8F5] rounded-[1.5rem] p-6 sm:p-8 lg:p-10 shadow-[0_24px_50px_rgba(0,25,110,0.18)] flex flex-col justify-between">
                  <div>
                    <EditableText
                      as="span"
                      value={data.about.kicker}
                      onChange={(val) =>
                        updateData({ ...data, about: { ...data.about, kicker: val } })
                      }
                      isEditing={isEditing}
                      className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--swiss-accent)] block mb-3"
                    />
                    <h2
                      style={{ textWrap: 'balance' }}
                      className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] tracking-tight text-[#111111]"
                    >
                      <EditableText
                        value={data.about.headingPrefix}
                        onChange={(val) =>
                          updateData({
                            ...data,
                            about: { ...data.about, headingPrefix: val },
                          })
                        }
                        isEditing={isEditing}
                      />
                      <EditableText
                        value={data.about.headingHighlight}
                        onChange={(val) =>
                          updateData({
                            ...data,
                            about: { ...data.about, headingHighlight: val },
                          })
                        }
                        isEditing={isEditing}
                        className="text-[var(--swiss-accent)]"
                      />
                    </h2>

                    <EditableText
                      as="p"
                      value={data.about.bio}
                      onChange={(val) =>
                        updateData({ ...data, about: { ...data.about, bio: val } })
                      }
                      isEditing={isEditing}
                      multiline
                      className="mt-5 text-base text-[#555555] leading-relaxed block"
                    />
                  </div>

                  {/* 3 Metric Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-7">
                    {data.about.metrics.map((metric, idx) => (
                      <div
                        key={metric.id}
                        style={{
                          background: 'linear-gradient(180deg, #FFFFFF 0%, #EFF4FF 100%)',
                        }}
                        className="border border-[#DCE7FF] rounded-2xl p-5"
                      >
                        <EditableText
                          as="p"
                          value={metric.value}
                          onChange={(val) => {
                            const next = [...data.about.metrics];
                            next[idx] = { ...metric, value: val };
                            updateData({
                              ...data,
                              about: { ...data.about, metrics: next },
                            });
                          }}
                          isEditing={isEditing}
                          className={`font-display font-extrabold text-3xl sm:text-4xl tracking-tight tabular-nums block ${
                            metric.highlight
                              ? 'text-[var(--swiss-accent)]'
                              : 'text-[#111111]'
                          }`}
                        />
                        <EditableText
                          as="p"
                          value={metric.label}
                          onChange={(val) => {
                            const next = [...data.about.metrics];
                            next[idx] = { ...metric, label: val };
                            updateData({
                              ...data,
                              about: { ...data.about, metrics: next },
                            });
                          }}
                          isEditing={isEditing}
                          className="text-xs font-semibold uppercase tracking-wider text-[#111111] mt-2 block"
                        />
                        <EditableText
                          as="p"
                          value={metric.sublabel}
                          onChange={(val) => {
                            const next = [...data.about.metrics];
                            next[idx] = { ...metric, sublabel: val };
                            updateData({
                              ...data,
                              about: { ...data.about, metrics: next },
                            });
                          }}
                          isEditing={isEditing}
                          className="text-xs text-[#555555] mt-0.5 block"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Design Stack & Tools (Full-width Aesthetic Bento Grid with Logos) */}
                  <div className="pt-6 border-t border-[#DCE7FF]">
                    <div className="flex items-center justify-between mb-4">
                      <EditableText
                        as="h3"
                        value={data.about.toolsHeading}
                        onChange={(val) =>
                          updateData({
                            ...data,
                            about: { ...data.about, toolsHeading: val },
                          })
                        }
                        isEditing={isEditing}
                        className="text-xs font-bold uppercase tracking-[0.14em] text-[#111111]"
                      />
                      {isEditing && (
                        <button
                          type="button"
                          onClick={() => openInspectorSection('about')}
                          className="text-xs font-semibold text-[var(--swiss-accent)] hover:underline cursor-pointer"
                        >
                          Edit Stack
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {data.about.tools.map((tool, idx) => {
                        const meta = getToolBadgeMeta(tool);
                        return (
                          <div
                            key={tool}
                            style={{
                              background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FF 100%)',
                            }}
                            className="group flex items-center justify-between gap-3 rounded-2xl border border-[#DCE7FF] p-3.5 hover:border-[var(--swiss-accent)]/60 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_rgba(0,71,255,0.28)] transition-all duration-200"
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <div className="w-11 h-11 rounded-xl bg-white border border-[#E2EBFF] shadow-xs flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                                {meta.variant === 'canva-circle' && meta.logoUrl ? (
                                  <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                                    <img
                                      src={meta.logoUrl}
                                      alt={`${tool} logo`}
                                      className="w-full h-full object-cover scale-[1.44]"
                                    />
                                  </div>
                                ) : meta.variant === 'rounded-square' && meta.logoUrl ? (
                                  <img
                                    src={meta.logoUrl}
                                    alt={`${tool} logo`}
                                    className="w-8 h-8 rounded-lg object-cover"
                                  />
                                ) : meta.logoUrl ? (
                                  <img
                                    src={meta.logoUrl}
                                    alt={`${tool} logo`}
                                    className="w-8 h-8 object-contain"
                                  />
                                ) : (
                                  <span className="font-display font-extrabold text-xs uppercase text-[var(--swiss-accent)]">
                                    {tool.slice(0, 2)}
                                  </span>
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="font-display font-bold text-sm text-[#111111] truncate group-hover:text-[var(--swiss-accent)] transition-colors">
                                  {tool}
                                </p>
                                <p className="text-[11px] font-medium text-[#555555] truncate">
                                  {meta.subtitle}
                                </p>
                              </div>
                            </div>
                            <span className="font-mono text-[10px] font-semibold text-[#94A3B8] shrink-0">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            5. SERVICES (INTERACTIVE ACCORDION)
        ========================================================== */}
        <section
          id="services"
          style={{
            background: `linear-gradient(180deg, color-mix(in srgb, ${data.theme.accentColor} 14%, #FFFFFF) 0%, #F5F8FF 48%, #FFFFFF 100%)`,
          }}
          className="py-16 sm:py-24 border-t border-[#DCE7FF]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <EditableText
                  as="span"
                  value={data.services.kicker}
                  onChange={(val) =>
                    updateData({ ...data, services: { ...data.services, kicker: val } })
                  }
                  isEditing={isEditing}
                  className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--swiss-accent)] block mb-3"
                />
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.08] tracking-tight text-[#111111]">
                  <EditableText
                    value={data.services.headingPrefix}
                    onChange={(val) =>
                      updateData({
                        ...data,
                        services: { ...data.services, headingPrefix: val },
                      })
                    }
                    isEditing={isEditing}
                  />
                  <EditableText
                    value={data.services.headingHighlight}
                    onChange={(val) =>
                      updateData({
                        ...data,
                        services: { ...data.services, headingHighlight: val },
                      })
                    }
                    isEditing={isEditing}
                    className="text-[var(--swiss-accent)]"
                  />
                </h2>
                <EditableText
                  as="p"
                  value={data.services.description}
                  onChange={(val) =>
                    updateData({
                      ...data,
                      services: { ...data.services, description: val },
                    })
                  }
                  isEditing={isEditing}
                  multiline
                  className="mt-5 text-base text-[#555555] leading-relaxed block"
                />
                <div className="mt-8 flex items-center gap-3">
                  <a
                    href="#contact"
                    style={{
                      background: `linear-gradient(135deg, #2563EB 0%, ${data.theme.accentColor} 100%)`,
                    }}
                    className="inline-flex items-center gap-3 hover:brightness-110 text-white font-semibold text-sm px-6 py-3.5 rounded-full shadow-[0_10px_24px_rgba(0,71,255,0.24)] transition-all whitespace-nowrap shrink-0"
                  >
                    <EditableText
                      value={data.services.ctaLabel}
                      onChange={(val) =>
                        updateData({
                          ...data,
                          services: { ...data.services, ctaLabel: val },
                        })
                      }
                      isEditing={isEditing}
                      darkSurface
                    />
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  {isEditing && (
                    <button
                      type="button"
                      onClick={() => openInspectorSection('services')}
                      className="px-4 py-3 rounded-full border border-[#DCE7FF] bg-white hover:border-[var(--swiss-accent)] text-xs font-semibold text-[#111111] cursor-pointer"
                    >
                      Manage Services
                    </button>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                {data.services.items.map((srv, idx) => {
                  const isOpen = openServiceId === srv.id;
                  return (
                    <div
                      key={srv.id}
                      onClick={() => setOpenServiceId(isOpen ? '' : srv.id)}
                      className="bg-gradient-to-b from-white to-[#F8FAFF] border border-[#DCE7FF] hover:border-[var(--swiss-accent)] rounded-2xl p-6 sm:p-7 shadow-[0_8px_24px_-12px_rgba(0,71,255,0.12)] transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                          <div
                            style={{
                              background: `linear-gradient(135deg, #3B82F6 0%, ${data.theme.accentColor} 100%)`,
                            }}
                            className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-sm"
                          >
                            <ServiceIcon icon={srv.icon} />
                          </div>
                          <div className="min-w-0">
                            <EditableText
                              as="h3"
                              value={srv.title}
                              onChange={(val) => {
                                const next = [...data.services.items];
                                next[idx] = { ...srv, title: val };
                                updateData({
                                  ...data,
                                  services: { ...data.services, items: next },
                                });
                              }}
                              isEditing={isEditing}
                              className="font-display font-bold text-lg sm:text-xl text-[#111111] block"
                            />
                            <EditableText
                              as="p"
                              value={srv.summary}
                              onChange={(val) => {
                                const next = [...data.services.items];
                                next[idx] = { ...srv, summary: val };
                                updateData({
                                  ...data,
                                  services: { ...data.services, items: next },
                                });
                              }}
                              isEditing={isEditing}
                              className="text-sm text-[#555555] mt-0.5 block"
                            />
                          </div>
                        </div>

                        <span
                          className={`w-9 h-9 rounded-full border flex items-center justify-center transition-transform duration-200 shrink-0 ${
                            isOpen
                              ? 'rotate-90 bg-[var(--swiss-accent)] text-white border-[var(--swiss-accent)]'
                              : 'border-[#E2E2E2] text-[#111111]'
                          }`}
                        >
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </div>

                      {isOpen && (
                        <div className="pt-5 mt-5 border-t border-[#E2E2E2] text-sm text-[#555555] space-y-3">
                          <EditableText
                            as="p"
                            value={srv.description}
                            onChange={(val) => {
                              const next = [...data.services.items];
                              next[idx] = { ...srv, description: val };
                              updateData({
                                ...data,
                                services: { ...data.services, items: next },
                              });
                            }}
                            isEditing={isEditing}
                            multiline
                            className="block leading-relaxed"
                          />
                          <p className="text-xs font-medium text-[#111111] pt-1">
                            {srv.tags.join(' · ')}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            6. PRICE LIST (WHITE-TO-BLUE GRADIENT TIER CARDS)
        ========================================================== */}
        <section
          id="pricelist"
          style={{
            background: `linear-gradient(180deg, #FFFFFF 0%, #F4F8FF 52%, color-mix(in srgb, ${data.theme.accentColor} 16%, #FFFFFF) 100%)`,
          }}
          className="py-16 sm:py-24 border-t border-[#DCE7FF]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <EditableText
                  as="span"
                  value={data.priceList.kicker}
                  onChange={(val) =>
                    updateData({
                      ...data,
                      priceList: { ...data.priceList, kicker: val },
                    })
                  }
                  isEditing={isEditing}
                  className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--swiss-accent)] block mb-3"
                />
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#111111]">
                  <EditableText
                    value={data.priceList.headingPrefix}
                    onChange={(val) =>
                      updateData({
                        ...data,
                        priceList: { ...data.priceList, headingPrefix: val },
                      })
                    }
                    isEditing={isEditing}
                  />
                  <EditableText
                    value={data.priceList.headingHighlight}
                    onChange={(val) =>
                      updateData({
                        ...data,
                        priceList: { ...data.priceList, headingHighlight: val },
                      })
                    }
                    isEditing={isEditing}
                    className="text-[var(--swiss-accent)]"
                  />
                </h2>
                <EditableText
                  as="p"
                  value={data.priceList.description}
                  onChange={(val) =>
                    updateData({
                      ...data,
                      priceList: { ...data.priceList, description: val },
                    })
                  }
                  isEditing={isEditing}
                  multiline
                  className="mt-4 text-base text-[#555555] max-w-2xl leading-relaxed block"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-1 bg-white/90 p-1.5 rounded-full border border-[#DCE7FF] shadow-xs">
                  {(
                    [
                      { id: 'all', label: 'Semua Paket' },
                      { id: 'logo', label: 'Logo Design' },
                      { id: 'sosmed', label: 'Sosmed Design' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPriceTab(tab.id)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        priceTab === tab.id
                          ? 'bg-[var(--swiss-accent)] text-white shadow-xs'
                          : 'text-[#555555] hover:text-[#111111]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {isEditing && (
                  <button
                    type="button"
                    onClick={() => openInspectorSection('pricelist')}
                    className="px-4 py-2.5 rounded-full border border-[#DCE7FF] bg-white hover:border-[var(--swiss-accent)] text-xs font-semibold text-[#111111] shrink-0 whitespace-nowrap cursor-pointer"
                  >
                    Manage Price List
                  </button>
                )}
              </div>
            </div>

            {priceTab !== 'sosmed' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
                {data.priceList.tiers.map((tier, tIdx) => {
                  const isDark = tier.featured;
                  const waText = encodeURIComponent(
                    `Halo ${data.about.portraitName}, saya tertarik memesan paket Logo Design ${tier.name} (${tier.price}).`
                  );
                  const waUrl = `https://wa.me/${data.whatsappNumber.replace(/[^0-9]/g, '')}?text=${waText}`;

                  return (
                    <div
                      key={tier.id}
                      style={
                        isDark
                          ? {
                              background: `linear-gradient(160deg, #2563EB 0%, ${data.theme.accentColor} 46%, #00238F 100%)`,
                            }
                          : {
                              background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F8FF 100%)',
                            }
                      }
                      className={`rounded-3xl border p-7 sm:p-8 flex flex-col justify-between transition-all ${
                        isDark
                          ? 'text-white border-[#2563EB] shadow-[0_24px_50px_-16px_rgba(0,71,255,0.45)]'
                          : 'text-[#111111] border-[#DCE7FF] shadow-[0_12px_32px_-16px_rgba(0,71,255,0.14)]'
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-3">
                          <EditableText
                            as="h3"
                            value={tier.name}
                            onChange={(val) => {
                              const next = [...data.priceList.tiers];
                              next[tIdx] = { ...tier, name: val };
                              updateData({
                                ...data,
                                priceList: { ...data.priceList, tiers: next },
                              });
                            }}
                            isEditing={isEditing}
                            darkSurface={isDark}
                            className={`font-display font-extrabold text-2xl sm:text-3xl tracking-tight ${
                              isDark ? 'text-white' : 'text-[var(--swiss-accent)]'
                            }`}
                          />
                          {(tier.featuredLabel || isEditing) && (
                            <EditableText
                              value={tier.featuredLabel}
                              onChange={(val) => {
                                const next = [...data.priceList.tiers];
                                next[tIdx] = { ...tier, featuredLabel: val };
                                updateData({
                                  ...data,
                                  priceList: { ...data.priceList, tiers: next },
                                });
                              }}
                              isEditing={isEditing}
                              darkSurface={isDark}
                              placeholder="Label..."
                              className={`text-xs font-mono font-semibold uppercase tracking-wider shrink-0 ${
                                isDark ? 'text-blue-100' : 'text-[#555555]'
                              }`}
                            />
                          )}
                        </div>

                        <EditableText
                          as="p"
                          value={tier.subtitle}
                          onChange={(val) => {
                            const next = [...data.priceList.tiers];
                            next[tIdx] = { ...tier, subtitle: val };
                            updateData({
                              ...data,
                              priceList: { ...data.priceList, tiers: next },
                            });
                          }}
                          isEditing={isEditing}
                          darkSurface={isDark}
                          className={`text-sm mt-2 leading-relaxed block ${
                            isDark ? 'text-white/75' : 'text-[#555555]'
                          }`}
                        />

                        <div
                          className={`my-6 border-t ${
                            isDark ? 'border-white/15' : 'border-[#E2E2E2]'
                          }`}
                        />

                        <ul className="space-y-3">
                          {tier.features.map((feat, fIdx) => (
                            <li key={feat.id} className="flex items-start gap-3 text-sm">
                              <button
                                type="button"
                                disabled={!isEditing}
                                onClick={() => {
                                  if (!isEditing) return;
                                  const nextTiers = [...data.priceList.tiers];
                                  const nextFeats = [...tier.features];
                                  nextFeats[fIdx] = { ...feat, included: !feat.included };
                                  nextTiers[tIdx] = { ...tier, features: nextFeats };
                                  updateData({
                                    ...data,
                                    priceList: { ...data.priceList, tiers: nextTiers },
                                  });
                                }}
                                title={
                                  isEditing
                                    ? 'Klik untuk ubah status centang / silang'
                                    : undefined
                                }
                                className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                                  feat.included
                                    ? isDark
                                      ? 'bg-white text-[var(--swiss-accent)]'
                                      : 'bg-[var(--swiss-accent)] text-white'
                                    : isDark
                                      ? 'bg-white/15 text-white/50'
                                      : 'bg-[#EEF2FA] text-[#888888]'
                                } ${isEditing ? 'cursor-pointer hover:opacity-80' : 'cursor-default'}`}
                              >
                                {feat.included ? (
                                  <Check className="w-3.5 h-3.5" />
                                ) : (
                                  <X className="w-3.5 h-3.5" />
                                )}
                              </button>

                              <EditableText
                                value={feat.text}
                                onChange={(val) => {
                                  const nextTiers = [...data.priceList.tiers];
                                  const nextFeats = [...tier.features];
                                  nextFeats[fIdx] = { ...feat, text: val };
                                  nextTiers[tIdx] = { ...tier, features: nextFeats };
                                  updateData({
                                    ...data,
                                    priceList: { ...data.priceList, tiers: nextTiers },
                                  });
                                }}
                                isEditing={isEditing}
                                darkSurface={isDark}
                                className={
                                  feat.included
                                    ? isDark
                                      ? 'text-white/95 font-medium'
                                      : 'text-[#111111] font-medium'
                                    : isDark
                                      ? 'text-white/45 line-through'
                                      : 'text-[#888888] line-through'
                                }
                              />
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className={`mt-8 pt-6 border-t flex items-center justify-between gap-4 ${
                          isDark ? 'border-white/15' : 'border-[#E2E2E2]'
                        }`}
                      >
                        <EditableText
                          value={tier.price}
                          onChange={(val) => {
                            const next = [...data.priceList.tiers];
                            next[tIdx] = { ...tier, price: val };
                            updateData({
                              ...data,
                              priceList: { ...data.priceList, tiers: next },
                            });
                          }}
                          isEditing={isEditing}
                          darkSurface={isDark}
                          className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight tabular-nums"
                        />

                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                            isDark
                              ? 'bg-white hover:bg-[#111111] text-[#111111] hover:text-white shadow-sm'
                              : 'bg-[var(--swiss-accent)] hover:bg-[#111111] text-white'
                          }`}
                        >
                          <EditableText
                            value={tier.ctaLabel}
                            onChange={(val) => {
                              const next = [...data.priceList.tiers];
                              next[tIdx] = { ...tier, ctaLabel: val };
                              updateData({
                                ...data,
                                priceList: { ...data.priceList, tiers: next },
                              });
                            }}
                            isEditing={isEditing}
                            darkSurface={!isDark}
                          />
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Sosmed Design Pricelist Subsection */}
            {priceTab !== 'logo' && (
              <div className={priceTab === 'all' ? 'mt-16 sm:mt-20 pt-14 border-t border-[#DCE7FF]' : ''}>
                <div className="mb-10">
                  <h3 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-[#111111]">
                    <EditableText
                      value={data.priceList.sosmedHeadingPrefix}
                      onChange={(val) =>
                        updateData({
                          ...data,
                          priceList: { ...data.priceList, sosmedHeadingPrefix: val },
                        })
                      }
                      isEditing={isEditing}
                    />
                    <EditableText
                      value={data.priceList.sosmedHeadingHighlight}
                      onChange={(val) =>
                        updateData({
                          ...data,
                          priceList: { ...data.priceList, sosmedHeadingHighlight: val },
                        })
                      }
                      isEditing={isEditing}
                      className="text-[var(--swiss-accent)]"
                    />
                  </h3>
                  <EditableText
                    as="p"
                    value={data.priceList.sosmedDescription}
                    onChange={(val) =>
                      updateData({
                        ...data,
                        priceList: { ...data.priceList, sosmedDescription: val },
                      })
                    }
                    isEditing={isEditing}
                    multiline
                    className="mt-3 text-base text-[#555555] max-w-2xl leading-relaxed block"
                  />
                </div>

                {(['row3', 'row2'] as const).map((rowType) => {
                  const rowTiers = data.priceList.sosmedTiers
                    .map((t, idx) => ({ tier: t, sIdx: idx }))
                    .filter(({ tier }) =>
                      rowType === 'row2' ? tier.layout === 'row2' : tier.layout !== 'row2'
                    );
                  if (rowTiers.length === 0) return null;

                  const renderSosmedIcon = (iconName?: SosmedIconType) => {
                    switch (iconName) {
                      case 'crown':
                        return <Crown className="w-5 h-5" />;
                      case 'send':
                        return <Send className="w-5 h-5" />;
                      case 'megaphone':
                        return <Megaphone className="w-5 h-5" />;
                      case 'chart':
                        return <BarChart3 className="w-5 h-5" />;
                      case 'leaf':
                      default:
                        return <Leaf className="w-5 h-5" />;
                    }
                  };

                  return (
                    <div
                      key={rowType}
                      className={
                        rowType === 'row2'
                          ? 'grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch mt-6 lg:mt-8'
                          : 'grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch'
                      }
                    >
                      {rowTiers.map(({ tier, sIdx }: { tier: PriceTierItem; sIdx: number }) => {
                        const isDark = tier.featured;
                        const isWide = rowType === 'row2';
                        const waText = encodeURIComponent(
                          `Halo ${data.about.portraitName}, saya tertarik memesan Sosmed Design ${tier.name} (${tier.price}).`
                        );
                        const waUrl = `https://wa.me/${data.whatsappNumber.replace(/[^0-9]/g, '')}?text=${waText}`;

                        return (
                          <div
                            key={tier.id}
                            style={
                              isDark
                                ? {
                                    background: `linear-gradient(160deg, #2563EB 0%, ${data.theme.accentColor} 46%, #00238F 100%)`,
                                  }
                                : {
                                    background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F8FF 100%)',
                                  }
                            }
                            className={`rounded-3xl border p-6 sm:p-8 flex flex-col justify-between transition-all ${
                              isDark
                                ? 'text-white border-[#2563EB] shadow-[0_24px_50px_-16px_rgba(0,71,255,0.45)]'
                                : 'text-[#111111] border-[#DCE7FF] shadow-[0_12px_32px_-16px_rgba(0,71,255,0.14)]'
                            }`}
                          >
                            <div>
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-center gap-3.5 min-w-0">
                                  <div
                                    style={
                                      isDark
                                        ? undefined
                                        : {
                                            background: `linear-gradient(135deg, #3B82F6 0%, ${data.theme.accentColor} 100%)`,
                                          }
                                    }
                                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                                      isDark
                                        ? 'bg-white text-[var(--swiss-accent)]'
                                        : 'text-white'
                                    }`}
                                  >
                                    {renderSosmedIcon(tier.icon)}
                                  </div>
                                  <div className="min-w-0">
                                    <EditableText
                                      as="h3"
                                      value={tier.name}
                                      onChange={(val) => {
                                        const next = [...data.priceList.sosmedTiers];
                                        next[sIdx] = { ...tier, name: val };
                                        updateData({
                                          ...data,
                                          priceList: { ...data.priceList, sosmedTiers: next },
                                        });
                                      }}
                                      isEditing={isEditing}
                                      darkSurface={isDark}
                                      className={`font-display font-extrabold text-xl sm:text-2xl tracking-tight block ${
                                        isDark ? 'text-white' : 'text-[#111111]'
                                      }`}
                                    />
                                    <EditableText
                                      as="p"
                                      value={tier.subtitle}
                                      onChange={(val) => {
                                        const next = [...data.priceList.sosmedTiers];
                                        next[sIdx] = { ...tier, subtitle: val };
                                        updateData({
                                          ...data,
                                          priceList: { ...data.priceList, sosmedTiers: next },
                                        });
                                      }}
                                      isEditing={isEditing}
                                      darkSurface={isDark}
                                      className={`text-xs sm:text-sm mt-0.5 block ${
                                        isDark ? 'text-blue-100' : 'text-[#555555]'
                                      }`}
                                    />
                                  </div>
                                </div>

                                {(tier.featuredLabel || isEditing) && (
                                  <EditableText
                                    value={tier.featuredLabel}
                                    onChange={(val) => {
                                      const next = [...data.priceList.sosmedTiers];
                                      next[sIdx] = { ...tier, featuredLabel: val };
                                      updateData({
                                        ...data,
                                        priceList: { ...data.priceList, sosmedTiers: next },
                                      });
                                    }}
                                    isEditing={isEditing}
                                    darkSurface={isDark}
                                    placeholder="Label..."
                                    className={`text-[11px] font-mono font-semibold uppercase tracking-wider shrink-0 ${
                                      isDark ? 'text-blue-100' : 'text-[var(--swiss-accent)]'
                                    }`}
                                  />
                                )}
                              </div>

                              <div
                                className={`my-5 border-t ${
                                  isDark ? 'border-white/15' : 'border-[#E2E8F5]'
                                }`}
                              />

                              <p
                                className={`text-xs font-bold uppercase tracking-wider mb-3 ${
                                  isDark ? 'text-blue-100' : 'text-[#555555]'
                                }`}
                              >
                                Included
                              </p>

                              <ul
                                className={
                                  isWide
                                    ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5'
                                    : 'space-y-2.5'
                                }
                              >
                                {tier.features.map((feat, fIdx) => (
                                  <li key={feat.id} className="flex items-start gap-2.5 text-sm">
                                    <button
                                      type="button"
                                      disabled={!isEditing}
                                      onClick={() => {
                                        if (!isEditing) return;
                                        const nextTiers = [...data.priceList.sosmedTiers];
                                        const nextFeats = [...tier.features];
                                        nextFeats[fIdx] = { ...feat, included: !feat.included };
                                        nextTiers[sIdx] = { ...tier, features: nextFeats };
                                        updateData({
                                          ...data,
                                          priceList: { ...data.priceList, sosmedTiers: nextTiers },
                                        });
                                      }}
                                      title={
                                        isEditing
                                          ? 'Klik untuk ubah status centang / silang'
                                          : undefined
                                      }
                                      className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                                        feat.included
                                          ? isDark
                                            ? 'bg-white text-[var(--swiss-accent)]'
                                            : 'bg-[var(--swiss-accent)] text-white'
                                          : isDark
                                            ? 'bg-white/15 text-white/50'
                                            : 'bg-[#EEF2FA] text-[#888888]'
                                      } ${isEditing ? 'cursor-pointer hover:opacity-80' : 'cursor-default'}`}
                                    >
                                      {feat.included ? (
                                        <Check className="w-3.5 h-3.5" />
                                      ) : (
                                        <X className="w-3.5 h-3.5" />
                                      )}
                                    </button>

                                    <EditableText
                                      value={feat.text}
                                      onChange={(val) => {
                                        const nextTiers = [...data.priceList.sosmedTiers];
                                        const nextFeats = [...tier.features];
                                        nextFeats[fIdx] = { ...feat, text: val };
                                        nextTiers[sIdx] = { ...tier, features: nextFeats };
                                        updateData({
                                          ...data,
                                          priceList: { ...data.priceList, sosmedTiers: nextTiers },
                                        });
                                      }}
                                      isEditing={isEditing}
                                      darkSurface={isDark}
                                      className={
                                        feat.included
                                          ? isDark
                                            ? 'text-white/95 font-medium'
                                            : 'text-[#111111] font-medium'
                                          : isDark
                                            ? 'text-white/45 line-through'
                                            : 'text-[#888888] line-through'
                                      }
                                    />
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div
                              className={`mt-7 pt-5 border-t flex flex-wrap items-center justify-between gap-3 ${
                                isDark ? 'border-white/15' : 'border-[#E2E8F5]'
                              }`}
                            >
                              <EditableText
                                value={tier.price}
                                onChange={(val) => {
                                  const next = [...data.priceList.sosmedTiers];
                                  next[sIdx] = { ...tier, price: val };
                                  updateData({
                                    ...data,
                                    priceList: { ...data.priceList, sosmedTiers: next },
                                  });
                                }}
                                isEditing={isEditing}
                                darkSurface={isDark}
                                className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight tabular-nums"
                              />

                              <a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                                  isDark
                                    ? 'bg-white hover:bg-[#111111] text-[#111111] hover:text-white shadow-sm'
                                    : 'bg-[var(--swiss-accent)] hover:bg-[#111111] text-white'
                                }`}
                              >
                                <EditableText
                                  value={tier.ctaLabel}
                                  onChange={(val) => {
                                    const next = [...data.priceList.sosmedTiers];
                                    next[sIdx] = { ...tier, ctaLabel: val };
                                    updateData({
                                      ...data,
                                      priceList: { ...data.priceList, sosmedTiers: next },
                                    });
                                  }}
                                  isEditing={isEditing}
                                  darkSurface={!isDark}
                                />
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* =========================================================
            7. CONTACT & FOOTER (MATCHING HERO BLUE GRADIENT)
        ========================================================== */}
        <footer
          id="contact"
          style={{
            background: `linear-gradient(180deg, color-mix(in srgb, ${data.theme.accentColor} 16%, #FFFFFF) 0%, #FFFFFF 100%)`,
          }}
          className="pt-8 pb-12 px-4 sm:px-8 lg:px-12"
        >
          <div
            style={{
              background: `linear-gradient(155deg, #2563EB 0%, ${data.theme.accentColor} 38%, #00238F 78%, #000D3D 100%)`,
            }}
            className="max-w-7xl mx-auto text-white rounded-3xl p-8 sm:p-14 lg:p-20 shadow-[0_28px_70px_-20px_rgba(0,45,160,0.42)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/20">
              <EditableText
                value={data.contact.kicker}
                onChange={(val) =>
                  updateData({ ...data, contact: { ...data.contact, kicker: val } })
                }
                isEditing={isEditing}
                darkSurface
                className="text-xs font-bold uppercase tracking-[0.16em] text-blue-100"
              />
              <EditableText
                value={data.contact.responseNote}
                onChange={(val) =>
                  updateData({
                    ...data,
                    contact: { ...data.contact, responseNote: val },
                  })
                }
                isEditing={isEditing}
                darkSurface
                className="text-xs font-mono text-white/80"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end my-12 sm:my-16">
              <div className="lg:col-span-8">
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-tight">
                  <EditableText
                    value={data.contact.headingPrefix}
                    onChange={(val) =>
                      updateData({
                        ...data,
                        contact: { ...data.contact, headingPrefix: val },
                      })
                    }
                    isEditing={isEditing}
                    darkSurface
                  />
                  <EditableText
                    value={data.contact.headingHighlight}
                    onChange={(val) =>
                      updateData({
                        ...data,
                        contact: { ...data.contact, headingHighlight: val },
                      })
                    }
                    isEditing={isEditing}
                    darkSurface
                    className="text-blue-200"
                  />
                </h2>
                <EditableText
                  as="p"
                  value={data.contact.description}
                  onChange={(val) =>
                    updateData({
                      ...data,
                      contact: { ...data.contact, description: val },
                    })
                  }
                  isEditing={isEditing}
                  multiline
                  darkSurface
                  className="mt-5 text-base sm:text-lg text-white/75 max-w-xl block"
                />
              </div>

              <div className="lg:col-span-4 space-y-4">
                <a
                  href={`https://wa.me/${(data.whatsappNumber || '6281267765343').replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white/10 hover:bg-white/15 border border-white/20 rounded-2xl p-5 transition-colors group"
                >
                  <p className="text-xs uppercase tracking-widest text-blue-100/80 font-semibold mb-2">
                    WhatsApp Direct
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-xs">
                        <svg
                          className="w-4 h-4 fill-current"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.49 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.33-1.66a11.86 11.86 0 005.73 1.46h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8a9.87 9.87 0 01-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.85 9.85 0 01-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 012.89 7c0 5.46-4.44 9.89-9.88 9.89zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.13 4.54.72.31 1.28.5 1.71.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
                        </svg>
                      </span>
                      <span className="font-display font-bold text-sm sm:text-base text-white truncate">
                        Klik untuk diskusi!
                      </span>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-full bg-white text-[#111111] group-hover:bg-blue-50 shadow-sm whitespace-nowrap transition-colors">
                      <span>Chat WA</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>

                <div className="bg-white/10 border border-white/20 rounded-2xl p-5">
                  <EditableText
                    as="p"
                    value={data.contact.emailLabel}
                    onChange={(val) =>
                      updateData({
                        ...data,
                        contact: { ...data.contact, emailLabel: val },
                      })
                    }
                    isEditing={isEditing}
                    darkSurface
                    className="text-xs uppercase tracking-widest text-blue-100/80 font-semibold mb-2 block"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <EditableText
                      value={data.contact.email}
                      onChange={(val) =>
                        updateData({ ...data, contact: { ...data.contact, email: val } })
                      }
                      isEditing={isEditing}
                      darkSurface
                      className="font-display font-bold text-sm sm:text-base text-white truncate min-w-0 select-all"
                    />
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className={`shrink-0 inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                        copiedEmail
                          ? 'bg-emerald-500 text-white'
                          : 'bg-white text-[#111111] hover:bg-blue-50 shadow-sm'
                      }`}
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display font-extrabold text-lg tracking-tight inline-flex items-baseline">
                  <EditableText
                    value={data.contact.footerBrand ?? data.brandName}
                    onChange={(val) =>
                      updateData({
                        ...data,
                        contact: { ...data.contact, footerBrand: val },
                      })
                    }
                    isEditing={isEditing}
                    darkSurface
                  />
                  <span className="text-blue-200">.</span>
                </span>
                <EditableText
                  value={data.contact.copyrightText}
                  onChange={(val) =>
                    updateData({
                      ...data,
                      contact: { ...data.contact, copyrightText: val },
                    })
                  }
                  isEditing={isEditing}
                  darkSurface
                  className="text-xs text-white/75"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {data.contact.socialLinks.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 hover:border-[var(--swiss-accent)] hover:bg-[var(--swiss-accent)] text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>{soc.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
                {isEditing && (
                  <button
                    type="button"
                    onClick={() => openInspectorSection('contact')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/25 text-xs font-semibold text-white/80 hover:text-white hover:border-white cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Edit Links</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* Case Study Lightbox Modal */}
      <CaseStudyModal
        project={activeModalProject}
        onClose={() => setActiveModalProjectId(null)}
        isEditing={isEditing}
        onUpdateProject={(updated) =>
          updateData({
            ...data,
            work: {
              ...data.work,
              projects: data.work.projects.map((p) =>
                p.id === updated.id ? updated : p
              ),
            },
          })
        }
        onOpenProjectEditor={(id) => openInspectorSection('work', id)}
      />

      {/* Slide-Over Inspector Drawer */}
      <EditorDrawer
        isOpen={inspectorOpen}
        onClose={() => setInspectorOpen(false)}
        activeTab={inspectorTab}
        onTabChange={setInspectorTab}
        data={data}
        onChange={updateData}
        selectedProjectId={selectedProjectId}
        onSelectProjectId={setSelectedProjectId}
        onExportHtml={handleExportHtml}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onRequestReset={() => setConfirmResetOpen(true)}
      />

      {/* Floating Bottom Studio Dock */}
      <EditorBar
        isEditing={isEditing}
        onToggleEditing={setIsEditing}
        onOpenInspector={() => setInspectorOpen((v) => !v)}
        canUndo={history.length > 0}
        canRedo={redoStack.length > 0}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onExportHtml={handleExportHtml}
        saveStatus={saveStatus}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-5 z-50 bg-[#111111] text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg border border-white/15">
          {toastMessage}
        </div>
      )}

      {/* Custom Reset Confirmation Modal (No window.confirm) */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-[#E2E2E2] rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="font-display font-bold text-lg text-[#111111]">
              Reset Portofolio ke Versi Awal?
            </h3>
            <p className="text-sm text-[#555555] mt-2">
              Semua perubahan lokal akan diganti kembali dengan data awal Rico Mustamin. Anda masih bisa menekan Undo jika berubah pikiran.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#E2E2E2] text-xs font-semibold text-[#111111] hover:bg-[#F8F8F8] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 cursor-pointer"
              >
                Reset Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
