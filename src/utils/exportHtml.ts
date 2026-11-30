import { PortfolioData, PriceTierItem, ServiceIconType, SosmedIconType } from '../types/portfolio';
import { getToolBadgeMeta } from './toolStack';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getServiceSvg(icon: ServiceIconType): string {
  switch (icon) {
    case 'identity':
      return `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 4l3-3m0 0l3-3m-3 3l-3-3m3 3l3 3"/></svg>`;
    case 'editorial':
      return `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`;
    case 'direction':
      return `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>`;
    case 'motion':
      return `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>`;
  }
}

function getSosmedSvg(icon?: SosmedIconType): string {
  switch (icon) {
    case 'crown':
      return `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7l4.5 5L12 5l4.5 7L21 7l-2 11H5L3 7z"/></svg>`;
    case 'send':
      return `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>`;
    case 'megaphone':
      return `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 11v2a1 1 0 001 1h2l4 5V5L6 10H4a1 1 0 00-1 1zm11-5l7-2v16l-7-2"/></svg>`;
    case 'chart':
      return `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M18 20V10M12 20V4M6 20v-6"/></svg>`;
    case 'leaf':
    default:
      return `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 20A7 7 0 014 13C4 6 11 4 20 4c0 9-2 16-9 16z"/><path stroke-linecap="round" stroke-linejoin="round" d="M4 20l6-6"/></svg>`;
  }
}

export function generateStandaloneHtml(data: PortfolioData): string {
  const serializedProjects = JSON.stringify(
    data.work.projects.map((p) => ({
      id: p.id,
      title: p.title,
      subtitle: p.subtitle,
      category: p.category,
      year: p.year,
      client: p.client,
      role: p.role,
      spanClass: p.layoutWidth === 'wide' ? 'md:col-span-7' : 'md:col-span-5',
      aspectClass: p.layoutWidth === 'wide' ? 'aspect-[16/11]' : 'aspect-[4/4]',
      image: p.image,
      secondaryImage: p.secondaryImage,
      challenge: p.challenge,
      solution: p.solution,
    }))
  ).replace(/</g, '\\u003c');

  const filterButtonsHtml = data.work.categories
    .map(
      (cat) => `
      <button data-filter="${escapeHtml(cat)}" class="filter-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 text-swiss-muted hover:text-swiss-ink whitespace-nowrap">
        ${escapeHtml(cat)}
      </button>`
    )
    .join('');

  const metricsHtml = data.about.metrics
    .map(
      (m) => `
      <div style="background: linear-gradient(180deg, #FFFFFF 0%, #EFF4FF 100%);" class="border border-[#DCE7FF] rounded-2xl p-5 hover:border-swiss-blue transition-colors">
        <p class="font-display font-extrabold text-3xl sm:text-4xl ${m.highlight ? 'text-swiss-blue' : 'text-swiss-ink'} tracking-tight tabular-nums">${escapeHtml(m.value)}</p>
        <p class="text-xs font-semibold uppercase tracking-wider text-swiss-ink mt-2">${escapeHtml(m.label)}</p>
        <p class="text-xs text-swiss-muted mt-0.5">${escapeHtml(m.sublabel)}</p>
      </div>`
    )
    .join('');

  const toolsHtml = data.about.tools
    .map((tool, idx) => {
      const meta = getToolBadgeMeta(tool);
      const logoMarkup =
        meta.variant === 'canva-circle' && meta.logoUrl
          ? `<div class="w-8 h-8 rounded-full overflow-hidden shrink-0"><img src="${escapeHtml(meta.logoUrl)}" alt="${escapeHtml(tool)} logo" class="w-full h-full object-cover scale-[1.44]"></div>`
          : meta.variant === 'rounded-square' && meta.logoUrl
            ? `<img src="${escapeHtml(meta.logoUrl)}" alt="${escapeHtml(tool)} logo" class="w-8 h-8 rounded-lg object-cover">`
            : meta.logoUrl
              ? `<img src="${escapeHtml(meta.logoUrl)}" alt="${escapeHtml(tool)} logo" class="w-8 h-8 object-contain">`
              : `<span class="font-display font-extrabold text-xs uppercase text-swiss-blue">${escapeHtml(tool.slice(0, 2))}</span>`;

      return `
      <div style="background: linear-gradient(180deg, #FFFFFF 0%, #F4F7FF 100%);" class="group flex items-center justify-between gap-3 rounded-2xl border border-[#DCE7FF] p-3.5 hover:border-swiss-blue/60 transition-all duration-200">
        <div class="flex items-center gap-3.5 min-w-0">
          <div class="w-11 h-11 rounded-xl bg-white border border-[#E2EBFF] shadow-sm flex items-center justify-center shrink-0 overflow-hidden p-1.5">
            ${logoMarkup}
          </div>
          <div class="min-w-0">
            <p class="font-display font-bold text-sm text-swiss-ink truncate">${escapeHtml(tool)}</p>
            <p class="text-[11px] font-medium text-swiss-muted truncate">${escapeHtml(meta.subtitle)}</p>
          </div>
        </div>
        <span class="font-mono text-[10px] font-semibold text-slate-400 shrink-0">${String(idx + 1).padStart(2, '0')}</span>
      </div>`;
    })
    .join('');

  const servicesHtml = data.services.items
    .map(
      (srv, idx) => `
      <div class="accordion-item ${idx === 0 ? 'open' : ''} bg-gradient-to-b from-white to-[#F8FAFF] border border-[#DCE7FF] rounded-card p-6 sm:p-7 transition-all duration-300 hover:border-swiss-blue shadow-sm cursor-pointer">
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-4 sm:gap-5">
            <div style="background: linear-gradient(135deg, #3B82F6 0%, ${escapeHtml(data.theme.accentColor)} 100%);" class="w-12 h-12 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-sm">
              ${getServiceSvg(srv.icon)}
            </div>
            <div>
              <h3 class="font-display font-bold text-lg sm:text-xl text-swiss-ink">${escapeHtml(srv.title)}</h3>
              <p class="text-sm text-swiss-muted mt-0.5">${escapeHtml(srv.summary)}</p>
            </div>
          </div>
          <span class="accordion-arrow w-9 h-9 rounded-full border border-swiss-border flex items-center justify-center text-swiss-ink transition-all duration-300 shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
            </svg>
          </span>
        </div>
        <div class="accordion-content">
          <div class="accordion-inner">
            <div class="pt-5 mt-5 border-t border-swiss-border text-sm text-swiss-muted space-y-3">
              <p>${escapeHtml(srv.description)}</p>
              <div class="text-xs font-medium text-swiss-ink pt-1">
                ${srv.tags.map((tag) => escapeHtml(tag)).join(' · ')}
              </div>
            </div>
          </div>
        </div>
      </div>`
    )
    .join('');

  const priceListHtml = data.priceList.tiers
    .map((tier) => {
      const isDark = tier.featured;
      const waText = encodeURIComponent(
        `Halo ${data.about.portraitName}, saya tertarik memesan paket Logo Design ${tier.name} (${tier.price}).`
      );
      const waUrl = `https://wa.me/${data.whatsappNumber.replace(/[^0-9]/g, '')}?text=${waText}`;
      const featuresHtml = tier.features
        .map(
          (f) => `
          <li class="flex items-start gap-3 text-sm">
            <span class="w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
              f.included
                ? isDark
                  ? 'bg-white text-swiss-blue'
                  : 'bg-swiss-blue text-white'
                : isDark
                  ? 'bg-white/15 text-white/50'
                  : 'bg-[#EEF2FA] text-neutral-400'
            }">${f.included ? '✓' : '✕'}</span>
            <span class="${
              f.included
                ? isDark
                  ? 'text-white/95 font-medium'
                  : 'text-swiss-ink font-medium'
                : isDark
                  ? 'text-white/45 line-through'
                  : 'text-neutral-400 line-through'
            }">${escapeHtml(f.text)}</span>
          </li>`
        )
        .join('');

      return `
      <div style="${
        isDark
          ? `background: linear-gradient(160deg, #2563EB 0%, ${escapeHtml(data.theme.accentColor)} 46%, #00238F 100%);`
          : 'background: linear-gradient(180deg, #FFFFFF 0%, #F4F8FF 100%);'
      }" class="rounded-editorial border p-7 sm:p-8 flex flex-col justify-between ${
        isDark ? 'text-white border-[#2563EB] shadow-xl' : 'text-swiss-ink border-[#DCE7FF] shadow-md'
      }">
        <div>
          <div class="flex items-baseline justify-between gap-3">
            <h3 class="font-display font-extrabold text-2xl sm:text-3xl tracking-tight ${
              isDark ? 'text-white' : 'text-swiss-blue'
            }">${escapeHtml(tier.name)}</h3>
            ${
              tier.featuredLabel
                ? `<span class="text-xs font-mono font-semibold uppercase tracking-wider ${
                    isDark ? 'text-blue-100' : 'text-swiss-muted'
                  }">${escapeHtml(tier.featuredLabel)}</span>`
                : ''
            }
          </div>
          <p class="text-sm mt-2 ${isDark ? 'text-white/75' : 'text-swiss-muted'}">${escapeHtml(tier.subtitle)}</p>
          <div class="my-6 border-t ${isDark ? 'border-white/15' : 'border-swiss-border'}"></div>
          <ul class="space-y-3">${featuresHtml}</ul>
        </div>
        <div class="mt-8 pt-6 border-t flex items-center justify-between gap-4 ${
          isDark ? 'border-white/15' : 'border-swiss-border'
        }">
          <span class="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">${escapeHtml(tier.price)}</span>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
            isDark
              ? 'bg-white hover:bg-swiss-ink text-swiss-ink hover:text-white shadow-sm'
              : 'bg-swiss-blue hover:bg-swiss-ink text-white'
          }">
            <span>${escapeHtml(tier.ctaLabel)}</span>
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
          </a>
        </div>
      </div>`;
    })
    .join('');

  const renderSosmedTierCard = (tier: PriceTierItem, isWide: boolean) => {
    const isDark = tier.featured;
    const waText = encodeURIComponent(
      `Halo ${data.about.portraitName}, saya tertarik memesan Sosmed Design ${tier.name} (${tier.price}).`
    );
    const waUrl = `https://wa.me/${data.whatsappNumber.replace(/[^0-9]/g, '')}?text=${waText}`;
    const featuresHtml = tier.features
      .map(
        (f) => `
        <li class="flex items-start gap-2.5 text-sm">
          <span class="w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
            f.included
              ? isDark
                ? 'bg-white text-swiss-blue'
                : 'bg-swiss-blue text-white'
              : isDark
                ? 'bg-white/15 text-white/50'
                : 'bg-[#EEF2FA] text-neutral-400'
          }">${f.included ? '✓' : '✕'}</span>
          <span class="${
            f.included
              ? isDark
                ? 'text-white/95 font-medium'
                : 'text-swiss-ink font-medium'
              : isDark
                ? 'text-white/45 line-through'
                : 'text-neutral-400 line-through'
          }">${escapeHtml(f.text)}</span>
        </li>`
      )
      .join('');

    return `
      <div style="${
        isDark
          ? `background: linear-gradient(160deg, #2563EB 0%, ${escapeHtml(data.theme.accentColor)} 46%, #00238F 100%);`
          : 'background: linear-gradient(180deg, #FFFFFF 0%, #F4F8FF 100%);'
      }" class="rounded-editorial border p-6 sm:p-8 flex flex-col justify-between ${
        isDark ? 'text-white border-[#2563EB] shadow-xl' : 'text-swiss-ink border-[#DCE7FF] shadow-md'
      }">
        <div>
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3.5 min-w-0">
              <div style="${
                isDark
                  ? ''
                  : `background: linear-gradient(135deg, #3B82F6 0%, ${escapeHtml(data.theme.accentColor)} 100%);`
              }" class="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                isDark ? 'bg-white text-swiss-blue' : 'text-white'
              }">
                ${getSosmedSvg(tier.icon)}
              </div>
              <div class="min-w-0">
                <h4 class="font-display font-extrabold text-xl sm:text-2xl tracking-tight ${
                  isDark ? 'text-white' : 'text-swiss-ink'
                }">${escapeHtml(tier.name)}</h4>
                <p class="text-xs sm:text-sm mt-0.5 ${isDark ? 'text-blue-100' : 'text-swiss-muted'}">${escapeHtml(tier.subtitle)}</p>
              </div>
            </div>
            ${
              tier.featuredLabel
                ? `<span class="text-[11px] font-mono font-semibold uppercase tracking-wider shrink-0 ${
                    isDark ? 'text-blue-100' : 'text-swiss-blue'
                  }">${escapeHtml(tier.featuredLabel)}</span>`
                : ''
            }
          </div>
          <div class="my-5 border-t ${isDark ? 'border-white/15' : 'border-[#E2E8F5]'}"></div>
          <p class="text-xs font-bold uppercase tracking-wider mb-3 ${isDark ? 'text-blue-100' : 'text-swiss-muted'}">Included</p>
          <ul class="${isWide ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5' : 'space-y-2.5'}">${featuresHtml}</ul>
        </div>
        <div class="mt-7 pt-5 border-t flex flex-wrap items-center justify-between gap-3 ${
          isDark ? 'border-white/15' : 'border-[#E2E8F5]'
        }">
          <span class="font-display font-extrabold text-2xl sm:text-3xl tracking-tight tabular-nums">${escapeHtml(tier.price)}</span>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
            isDark
              ? 'bg-white hover:bg-swiss-ink text-swiss-ink hover:text-white shadow-sm'
              : 'bg-swiss-blue hover:bg-swiss-ink text-white'
          }">
            <span>${escapeHtml(tier.ctaLabel)}</span>
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
          </a>
        </div>
      </div>`;
  };

  const sosmedRow3Html = data.priceList.sosmedTiers
    .filter((t) => t.layout !== 'row2')
    .map((t) => renderSosmedTierCard(t, false))
    .join('');

  const sosmedRow2Html = data.priceList.sosmedTiers
    .filter((t) => t.layout === 'row2')
    .map((t) => renderSosmedTierCard(t, true))
    .join('');

  const socialLinksHtml = data.contact.socialLinks
    .map(
      (soc) => `
      <a href="${escapeHtml(soc.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 hover:border-swiss-blue hover:bg-swiss-blue text-xs font-semibold transition-all duration-300">
        <span>${escapeHtml(soc.label)}</span>
        <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
      </a>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(data.brandName)} — Graphic Designer & Art Director</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            'swiss-bg': '${escapeHtml(data.theme.backgroundColor)}',
            'swiss-ink': '#111111',
            'swiss-blue': '${escapeHtml(data.theme.accentColor)}',
            'swiss-border': '#E2E2E2',
            'swiss-muted': '#555555',
          },
          fontFamily: {
            display: ['"Plus Jakarta Sans"', 'sans-serif'],
            condensed: ['"Barlow Condensed"', 'sans-serif'],
            sans: ['"DM Sans"', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          borderRadius: {
            'editorial': '1.5rem',
            'card': '1.25rem',
          }
        }
      }
    }
  </script>
  <style>
    body {
      background-color: ${escapeHtml(data.theme.backgroundColor)};
      color: #111111;
      font-family: 'DM Sans', sans-serif;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }
    h1, h2, h3, h4, .font-display { font-family: 'Plus Jakarta Sans', sans-serif; }
    .font-condensed { font-family: 'Barlow Condensed', sans-serif; }
    .swiss-grid-bg {
      background-size: 64px 64px;
      background-image:
        linear-gradient(to right, rgba(17, 17, 17, 0.03) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(17, 17, 17, 0.03) 1px, transparent 1px);
    }
    .project-card img { transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1); }
    .project-card:hover img { transform: scale(1.04); }
    .hero-glow-portrait {
      filter: drop-shadow(0 0 28px rgba(0, 71, 255, 0.55)) drop-shadow(0 12px 32px rgba(0, 34, 153, 0.45));
      transition: filter 0.35s ease, transform 0.35s ease;
    }
    .editorial-portrait { filter: grayscale(100%) contrast(110%); transition: filter 0.4s ease, transform 0.4s ease; }
    .editorial-portrait-wrap:hover .editorial-portrait { filter: grayscale(15%) contrast(104%); transform: scale(1.02); }
    .accordion-content { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.35s cubic-bezier(0.16, 1, 0.3, 1); }
    .accordion-item.open .accordion-content { grid-template-rows: 1fr; }
    .accordion-inner { overflow: hidden; }
    .accordion-item.open .accordion-arrow { transform: rotate(90deg); background-color: ${escapeHtml(data.theme.accentColor)}; color: #FFFFFF; border-color: ${escapeHtml(data.theme.accentColor)}; }
    #caseStudyModal { transition: opacity 0.25s ease, visibility 0.25s ease; }
    #caseStudyModal.hidden-modal { opacity: 0; visibility: hidden; pointer-events: none; }
    #caseStudyModal.visible-modal { opacity: 1; visibility: visible; pointer-events: auto; }
  </style>
</head>
<body class="selection:bg-swiss-blue selection:text-white">
  <main>
    <section class="relative ${data.theme.showGridPattern ? 'swiss-grid-bg' : ''} pt-4 pb-10 sm:pt-6 sm:pb-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div style="background: linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 28%, #DCE7FF 52%, ${escapeHtml(data.theme.accentColor)} 82%, #00238F 100%);" class="relative rounded-[2rem] border border-[#E2E8F5] overflow-hidden shadow-2xl min-h-[600px] lg:min-h-[640px] flex flex-col justify-between">
          <div aria-hidden="true" style="background-image: linear-gradient(to right, rgba(0, 71, 255, 0.06) 1px, transparent 1px); background-size: 88px 100%;" class="pointer-events-none absolute inset-0 opacity-60"></div>
          <div aria-hidden="true" style="background-color: ${escapeHtml(data.theme.accentColor)};" class="pointer-events-none absolute top-[22%] -left-24 w-80 h-80 rounded-full opacity-25 blur-[90px]"></div>
          <div aria-hidden="true" style="background-color: ${escapeHtml(data.theme.accentColor)};" class="pointer-events-none absolute top-[20%] -right-24 w-80 h-80 rounded-full opacity-25 blur-[90px]"></div>

          <header class="relative z-30 px-5 sm:px-8 lg:px-10 pt-5 sm:pt-6 flex items-center justify-between gap-4">
            <a href="#" class="inline-flex items-center gap-2.5 text-swiss-ink font-display font-extrabold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0">
              <span style="background: linear-gradient(135deg, #3B82F6 0%, ${escapeHtml(data.theme.accentColor)} 100%);" class="w-8 h-8 rounded-lg text-white flex items-center justify-center shadow-sm shrink-0">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>
              </span>
              <span>${escapeHtml(data.brandName)}</span>
            </a>

            <nav class="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium text-swiss-muted">
              <a href="#" class="font-semibold text-swiss-blue border-b-2 border-swiss-blue pb-0.5 whitespace-nowrap shrink-0">Home</a>
              <a href="#work" class="hover:text-swiss-ink transition-colors whitespace-nowrap shrink-0">Work</a>
              <a href="#about" class="hover:text-swiss-ink transition-colors whitespace-nowrap shrink-0">About</a>
              <a href="#services" class="hover:text-swiss-ink transition-colors whitespace-nowrap shrink-0">Services</a>
              <a href="#pricelist" class="hover:text-swiss-ink transition-colors whitespace-nowrap shrink-0">Price List</a>
              <a href="#contact" class="hover:text-swiss-ink transition-colors whitespace-nowrap shrink-0">Contact</a>
            </nav>

            <div class="flex items-center gap-2 shrink-0">
              <a href="https://wa.me/${escapeHtml(data.whatsappNumber.replace(/[^0-9]/g, ''))}" target="_blank" rel="noopener noreferrer" style="background: linear-gradient(135deg, #2563EB 0%, ${escapeHtml(data.theme.accentColor)} 100%);" class="inline-flex items-center gap-2.5 text-white text-xs sm:text-sm font-semibold pl-4 pr-1.5 py-1.5 rounded-full shadow-lg hover:brightness-110 transition-all whitespace-nowrap shrink-0">
                <span class="hidden sm:inline">${escapeHtml(data.navCtaLabel)}</span>
                <span class="sm:hidden">WhatsApp</span>
                <span class="w-7 h-7 rounded-full bg-white text-swiss-blue flex items-center justify-center shrink-0">
                  <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.328-.141.641.172.313.781 1.297 1.688 2.109 1.156 1.031 2.141 1.359 2.453 1.516.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z"/></svg>
                </span>
              </a>
              <button id="mobileMenuBtn" aria-label="Toggle Menu" class="lg:hidden w-9 h-9 rounded-full bg-white border border-swiss-border text-swiss-ink flex items-center justify-center shadow-sm">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h10"/></svg>
              </button>
            </div>
          </header>

          <div id="mobileDrawer" class="lg:hidden hidden relative z-40 mx-4 sm:mx-6 mt-3 bg-white rounded-2xl p-5 shadow-xl border border-swiss-border">
            <nav class="flex flex-col space-y-3 font-display font-bold text-base text-swiss-ink">
              <a href="#work" class="mobile-link py-1.5 border-b border-swiss-border/60">Work</a>
              <a href="#about" class="mobile-link py-1.5 border-b border-swiss-border/60">About</a>
              <a href="#services" class="mobile-link py-1.5 border-b border-swiss-border/60">Services</a>
              <a href="#pricelist" class="mobile-link py-1.5 border-b border-swiss-border/60">Price List</a>
              <a href="#contact" class="mobile-link py-1.5">Contact</a>
            </nav>
          </div>

          <div class="relative flex-1 flex flex-col justify-end pt-6 sm:pt-10 lg:pt-0">
            <div class="relative lg:absolute lg:inset-x-0 lg:top-[22%] z-10 flex items-center justify-center px-4">
              <div style="-webkit-mask-image: linear-gradient(90deg, rgba(0,0,0,0.18) 0%, #000 18%, #000 82%, rgba(0,0,0,0.18) 100%); mask-image: linear-gradient(90deg, rgba(0,0,0,0.18) 0%, #000 18%, #000 82%, rgba(0,0,0,0.18) 100%);" class="w-full text-center">
                <p class="font-display font-bold tracking-[-0.04em] leading-none text-[2.85rem] sm:text-[5rem] md:text-[6.4rem] lg:text-[7.5rem] xl:text-[8.6rem] whitespace-nowrap text-swiss-blue opacity-85">
                  ${escapeHtml(data.hero.heroDisplayWord)}
                </p>
              </div>
            </div>

            <div class="relative z-20 mx-auto w-[260px] sm:w-[320px] lg:w-[370px] h-[280px] sm:h-[360px] lg:h-[455px] -mt-6 sm:-mt-10 lg:mt-6 flex items-end justify-center">
              <div aria-hidden="true" class="pointer-events-none absolute inset-x-4 bottom-8 top-8 rounded-full bg-[#3B82F6]/45 blur-[48px]"></div>
              <img src="${escapeHtml(data.hero.heroPhotoUrl)}" alt="${escapeHtml(data.hero.heroPhotoCaption)}" class="hero-glow-portrait relative z-10 w-full h-full object-contain object-bottom">
              <div aria-hidden="true" style="background: linear-gradient(180deg, transparent 0%, rgba(0, 42, 168, 0.88) 100%);" class="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-20"></div>
            </div>

            <div class="relative lg:absolute lg:inset-x-0 lg:bottom-0 z-30 px-5 sm:px-8 lg:px-10 pb-7 sm:pb-9 pt-4 lg:pt-0 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <h1 class="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] tracking-[-0.025em] text-white max-w-[330px]">
                ${escapeHtml(data.hero.headlinePrefix)}${escapeHtml(data.hero.headlineHighlight)}
              </h1>

              <div class="max-w-[340px] space-y-3.5">
                <div class="flex flex-wrap items-center gap-4">
                  <a href="#work" class="inline-flex items-center gap-3 bg-white hover:bg-swiss-ink text-swiss-ink hover:text-white font-semibold text-xs sm:text-sm pl-4 pr-1.5 py-1.5 rounded-full shadow-lg transition-colors whitespace-nowrap shrink-0">
                    <span>${escapeHtml(data.hero.ctaLabel)}</span>
                    <span style="background: linear-gradient(135deg, #3B82F6 0%, ${escapeHtml(data.theme.accentColor)} 100%);" class="w-7 h-7 rounded-full text-white flex items-center justify-center shrink-0">
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
                    </span>
                  </a>
                  <div class="flex items-center gap-1.5 text-white">
                    <span class="text-amber-300 text-sm leading-none" aria-hidden="true">★★★★★</span>
                    <span class="font-display font-bold text-sm tabular-nums">${escapeHtml(data.hero.heroTrustCount)}</span>
                  </div>
                </div>
                <p class="text-xs sm:text-[13px] text-white/90 leading-relaxed">
                  ${escapeHtml(data.hero.bioPrefix)}<strong class="font-semibold text-white">${escapeHtml(data.hero.bioName)}</strong>${escapeHtml(data.hero.bioSuffix)}
                </p>
              </div>
            </div>
          </div>
        </div>
    </section>

    <section id="work" style="background: linear-gradient(180deg, #FFFFFF 0%, #F4F7FF 62%, #E2ECFF 100%);" class="py-16 sm:py-24 border-t border-[#DCE7FF]">
      <div class="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span class="text-xs font-bold uppercase tracking-[0.14em] text-swiss-blue block mb-3">${escapeHtml(data.work.kicker)}</span>
            <h2 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-swiss-ink">
              ${escapeHtml(data.work.headingPrefix)}<span class="text-swiss-blue">${escapeHtml(data.work.headingHighlight)}</span>
            </h2>
          </div>
          <div id="filterControls" class="inline-flex flex-wrap items-center gap-1.5 bg-white/90 p-1.5 rounded-full border border-[#DCE7FF]">
            <button data-filter="all" class="filter-btn active px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all bg-swiss-blue text-white whitespace-nowrap">
              All (${String(
                data.work.categories.flatMap((cat) =>
                  data.work.projects.filter((p) => p.category === cat).slice(0, 2)
                ).length
              ).padStart(2, '0')})
            </button>
            ${filterButtonsHtml}
          </div>
        </div>
        <div id="portfolioGrid" class="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8"></div>
      </div>
    </section>

    <section id="about" style="background: linear-gradient(180deg, #E2ECFF 0%, #F4F7FF 50%, #E2ECFF 100%);" class="py-16 sm:py-24 border-t border-[#DCE7FF]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div style="background: linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 24%, #DCE7FF 50%, ${escapeHtml(data.theme.accentColor)} 82%, #00238F 100%);" class="relative rounded-[2rem] border border-[#DCE7FF] p-5 sm:p-8 lg:p-12 overflow-hidden shadow-2xl">
          <div aria-hidden="true" style="background-image: linear-gradient(to right, rgba(0, 71, 255, 0.06) 1px, transparent 1px); background-size: 88px 100%;" class="pointer-events-none absolute inset-0 opacity-60"></div>
          <div aria-hidden="true" style="background-color: ${escapeHtml(data.theme.accentColor)};" class="pointer-events-none absolute top-[22%] -left-24 w-80 h-80 rounded-full opacity-25 blur-[90px]"></div>

          <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div class="lg:col-span-5 relative flex flex-col items-center justify-center py-2">
              <div style="-webkit-mask-image: linear-gradient(180deg, #000 0%, #000 78%, transparent 100%); mask-image: linear-gradient(180deg, #000 0%, #000 78%, transparent 100%);" class="relative z-20 mx-auto w-[260px] sm:w-[320px] lg:w-[340px] h-[300px] sm:h-[360px] lg:h-[400px] flex items-end justify-center">
                <img src="${escapeHtml(data.about.portraitUrl === 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85' && data.hero.heroPhotoUrl !== 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85' ? data.hero.heroPhotoUrl : data.about.portraitUrl)}" alt="${escapeHtml(data.about.portraitName)}" class="relative z-10 w-full h-full object-contain object-bottom">
              </div>
              <div class="relative z-30 w-full max-w-[340px] mt-3 pt-4 border-t border-white/25 flex items-center justify-between text-white">
                <div>
                  <p class="font-display font-bold text-sm text-white">${escapeHtml(data.about.portraitName)}</p>
                  <p class="text-xs text-white/80">${escapeHtml(data.about.portraitRole)}</p>
                </div>
                <span class="text-xs font-mono font-semibold text-white/95">${escapeHtml(data.about.portraitEst)}</span>
              </div>
            </div>

            <div class="lg:col-span-7 bg-white/95 backdrop-blur-sm border border-[#E2E8F5] rounded-[1.5rem] p-6 sm:p-8 lg:p-10 shadow-xl flex flex-col justify-between">
              <div>
                <span class="text-xs font-bold uppercase tracking-[0.14em] text-swiss-blue block mb-3">${escapeHtml(data.about.kicker)}</span>
                <h2 class="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] tracking-tight text-swiss-ink">
                  ${escapeHtml(data.about.headingPrefix)}<span class="text-swiss-blue">${escapeHtml(data.about.headingHighlight)}</span>
                </h2>
                <p class="mt-5 text-base text-swiss-muted leading-relaxed">${escapeHtml(data.about.bio)}</p>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 my-7">${metricsHtml}</div>
              <div class="pt-6 border-t border-[#DCE7FF]">
                <h3 class="text-xs font-bold uppercase tracking-[0.14em] text-swiss-ink mb-4">${escapeHtml(data.about.toolsHeading)}</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">${toolsHtml}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="services" style="background: linear-gradient(180deg, #E2ECFF 0%, #F5F8FF 48%, #FFFFFF 100%);" class="py-16 sm:py-24 border-t border-[#DCE7FF]">
      <div class="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div class="lg:col-span-5 lg:sticky lg:top-28">
            <span class="text-xs font-bold uppercase tracking-[0.14em] text-swiss-blue block mb-3">${escapeHtml(data.services.kicker)}</span>
            <h2 class="font-display font-extrabold text-3xl sm:text-5xl leading-[1.08] tracking-tight text-swiss-ink">
              ${escapeHtml(data.services.headingPrefix)}<span class="text-swiss-blue">${escapeHtml(data.services.headingHighlight)}</span>
            </h2>
            <p class="mt-5 text-base text-swiss-muted leading-relaxed">${escapeHtml(data.services.description)}</p>
            <div class="mt-8">
              <a href="#contact" style="background: linear-gradient(135deg, #2563EB 0%, ${escapeHtml(data.theme.accentColor)} 100%);" class="inline-flex items-center gap-3 hover:brightness-110 text-white font-semibold text-sm px-6 py-3.5 rounded-full shadow-lg transition-all">
                <span>${escapeHtml(data.services.ctaLabel)}</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-7-7l7 7-7 7"/></svg>
              </a>
            </div>
          </div>
          <div class="lg:col-span-7 space-y-4">${servicesHtml}</div>
        </div>
      </div>
    </section>

    <section id="pricelist" style="background: linear-gradient(180deg, #FFFFFF 0%, #F4F8FF 52%, #E2ECFF 100%);" class="py-16 sm:py-24 border-t border-[#DCE7FF]">
      <div class="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span class="text-xs font-bold uppercase tracking-[0.14em] text-swiss-blue block mb-3">${escapeHtml(data.priceList.kicker)}</span>
            <h2 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-swiss-ink">
              ${escapeHtml(data.priceList.headingPrefix)}<span class="text-swiss-blue">${escapeHtml(data.priceList.headingHighlight)}</span>
            </h2>
            <p class="mt-4 text-base text-swiss-muted max-w-2xl leading-relaxed">${escapeHtml(data.priceList.description)}</p>
          </div>
          <div class="inline-flex items-center gap-1 bg-white/90 p-1.5 rounded-full border border-[#DCE7FF]">
            <button data-price-tab="all" class="price-tab-btn px-3.5 py-2 rounded-full text-xs font-semibold bg-swiss-blue text-white whitespace-nowrap">Semua Paket</button>
            <button data-price-tab="logo" class="price-tab-btn px-3.5 py-2 rounded-full text-xs font-semibold text-swiss-muted hover:text-swiss-ink whitespace-nowrap">Logo Design</button>
            <button data-price-tab="sosmed" class="price-tab-btn px-3.5 py-2 rounded-full text-xs font-semibold text-swiss-muted hover:text-swiss-ink whitespace-nowrap">Sosmed Design</button>
          </div>
        </div>

        <div id="logoPricelistBlock" class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          ${priceListHtml}
        </div>

        <div id="sosmedPricelistBlock" class="mt-16 sm:mt-20 pt-14 border-t border-[#DCE7FF]">
          <div class="mb-10">
            <h3 class="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-swiss-ink">
              ${escapeHtml(data.priceList.sosmedHeadingPrefix)}<span class="text-swiss-blue">${escapeHtml(data.priceList.sosmedHeadingHighlight)}</span>
            </h3>
            <p class="mt-3 text-base text-swiss-muted max-w-2xl leading-relaxed">${escapeHtml(data.priceList.sosmedDescription)}</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            ${sosmedRow3Html}
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch mt-6 lg:mt-8">
            ${sosmedRow2Html}
          </div>
        </div>
      </div>
    </section>

    <footer id="contact" style="background: linear-gradient(180deg, #E2ECFF 0%, #FFFFFF 100%);" class="pt-8 pb-12 px-4 sm:px-8 lg:px-12">
      <div style="background: linear-gradient(155deg, #2563EB 0%, ${escapeHtml(data.theme.accentColor)} 38%, #00238F 78%, #000D3D 100%);" class="max-w-7xl mx-auto text-white rounded-editorial p-8 sm:p-14 lg:p-20 shadow-2xl">
        <div class="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/20">
          <span class="text-xs font-bold uppercase tracking-[0.16em] text-blue-100">${escapeHtml(data.contact.kicker)}</span>
          <span class="text-xs font-mono text-white/80">${escapeHtml(data.contact.responseNote)}</span>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end my-12 sm:my-16">
          <div class="lg:col-span-8">
            <h2 class="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-tight">
              ${escapeHtml(data.contact.headingPrefix)}<span class="text-blue-200">${escapeHtml(data.contact.headingHighlight)}</span>
            </h2>
            <p class="mt-5 text-base sm:text-lg text-white/75 max-w-xl">${escapeHtml(data.contact.description)}</p>
          </div>
          <div class="lg:col-span-4 space-y-4">
            <a href="https://wa.me/${escapeHtml((data.whatsappNumber || '6281267765343').replace(/[^0-9]/g, ''))}" target="_blank" rel="noopener noreferrer" class="block bg-white/10 hover:bg-white/15 border border-white/20 rounded-2xl p-5 transition-colors group">
              <p class="text-xs uppercase tracking-widest text-blue-100/80 font-semibold mb-2">WhatsApp Direct</p>
              <div class="flex items-center justify-between gap-3">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                    <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.49 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.33-1.66a11.86 11.86 0 005.73 1.46h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8a9.87 9.87 0 01-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.85 9.85 0 01-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 012.89 7c0 5.46-4.44 9.89-9.88 9.89zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.13 4.54.72.31 1.28.5 1.71.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"/></svg>
                  </span>
                  <span class="font-display font-bold text-sm sm:text-base text-white truncate">Klik untuk diskusi!</span>
                </div>
                <span class="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-full bg-white text-swiss-ink group-hover:bg-blue-50 shadow-sm whitespace-nowrap">
                  <span>Chat WA</span>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
                </span>
              </div>
            </a>
            <div class="bg-white/10 border border-white/20 rounded-2xl p-5">
              <p class="text-xs uppercase tracking-widest text-blue-100/80 font-semibold mb-2">${escapeHtml(data.contact.emailLabel)}</p>
              <div class="flex items-center justify-between gap-3">
                <span class="font-display font-bold text-sm sm:text-base text-white truncate min-w-0 select-all">${escapeHtml(data.contact.email)}</span>
                <button id="copyEmailBtn" type="button" class="shrink-0 bg-white hover:bg-blue-50 text-swiss-ink text-xs font-bold px-4 py-2.5 rounded-full transition-colors cursor-pointer shadow-sm">
                  <span id="copyBtnLabel">Copy</span>
                </button>
              </div>
              <div id="copyToast" class="mt-3 hidden text-xs font-semibold text-emerald-300">Copied to clipboard!</div>
            </div>
          </div>
        </div>
        <div class="pt-8 border-t border-white/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div class="flex items-center gap-3">
            <span class="font-display font-extrabold text-lg tracking-tight">${escapeHtml(data.contact.footerBrand ?? data.brandName)}<span class="text-blue-200">.</span></span>
            <span class="text-xs text-white/75">${escapeHtml(data.contact.copyrightText)}</span>
          </div>
          <div class="flex flex-wrap items-center gap-3">${socialLinksHtml}</div>
        </div>
      </div>
    </footer>
  </main>

  <div id="caseStudyModal" class="hidden-modal fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-swiss-ink/75 backdrop-blur-sm overflow-y-auto">
    <div class="bg-white border border-swiss-border rounded-editorial max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative my-auto">
      <div class="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-swiss-border px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-2 text-xs text-swiss-muted font-medium">
          <span id="modalCategoryBadge" class="text-swiss-blue font-bold"></span>
          <span>·</span>
          <span id="modalYearBadge" class="font-mono"></span>
        </div>
        <button id="closeModalBtn" class="w-9 h-9 rounded-full border border-swiss-border hover:bg-swiss-ink hover:text-white flex items-center justify-center transition-colors">✕</button>
      </div>
      <div class="p-6 sm:p-10">
        <h3 id="modalTitle" class="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-swiss-ink"></h3>
        <p id="modalSubtitle" class="text-sm sm:text-base text-swiss-muted mt-2"></p>
        <div class="mt-6 rounded-2xl overflow-hidden border border-swiss-border bg-swiss-bg aspect-[16/9]">
          <img id="modalMainImg" src="" alt="" class="w-full h-full object-cover">
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 my-8 p-5 rounded-2xl bg-swiss-bg border border-swiss-border">
          <div><p class="text-[11px] font-bold uppercase tracking-wider text-swiss-muted">Client</p><p id="modalClient" class="text-sm font-semibold text-swiss-ink mt-1"></p></div>
          <div><p class="text-[11px] font-bold uppercase tracking-wider text-swiss-muted">Year</p><p id="modalYear" class="text-sm font-semibold text-swiss-ink mt-1"></p></div>
          <div class="col-span-2 sm:col-span-1"><p class="text-[11px] font-bold uppercase tracking-wider text-swiss-muted">Role & Scope</p><p id="modalRole" class="text-sm font-semibold text-swiss-ink mt-1"></p></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div><h4 class="font-display font-bold text-base text-swiss-ink">The Challenge</h4><p id="modalChallenge" class="mt-3 text-sm text-swiss-muted leading-relaxed"></p></div>
          <div><h4 class="font-display font-bold text-base text-swiss-blue">The Solution</h4><p id="modalSolution" class="mt-3 text-sm text-swiss-muted leading-relaxed"></p></div>
        </div>
        <div class="mt-8">
          <p class="text-xs font-bold uppercase tracking-wider text-swiss-muted mb-3">Visual Application & System Detail</p>
          <div class="rounded-2xl overflow-hidden border border-swiss-border bg-swiss-bg aspect-[21/9]">
            <img id="modalSecondaryImg" src="" alt="" class="w-full h-full object-cover">
          </div>
        </div>
      </div>
    </div>
  </div>

  <script>
    const projectsData = ${serializedProjects};
    const portfolioGrid = document.getElementById('portfolioGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const categoriesOrder = ${JSON.stringify(data.work.categories)};
    function renderProjects(filter = 'all') {
      const filtered = filter === 'all'
        ? categoriesOrder.flatMap(cat => projectsData.filter(p => p.category === cat).slice(0, 2))
        : projectsData.filter(p => p.category === filter);
      portfolioGrid.innerHTML = '';
      filtered.forEach((project, idx) => {
        const pairStart = Math.floor(idx / 2) * 2;
        const firstInPair = filtered[pairStart];
        const secondInPair = filtered[pairStart + 1];
        const hasMixedPairWidths = filter === 'all' && firstInPair && secondInPair && firstInPair.spanClass !== secondInPair.spanClass;
        const colSpan = hasMixedPairWidths ? project.spanClass : 'md:col-span-6';
        const aspect = hasMixedPairWidths ? project.aspectClass : 'aspect-[16/11]';
        const card = document.createElement('article');
        card.className = 'project-card group relative bg-white border border-swiss-border rounded-card overflow-hidden cursor-pointer hover:border-swiss-blue/50 transition-all duration-300 ' + colSpan;
        card.innerHTML = '<div class="relative w-full ' + aspect + ' overflow-hidden bg-swiss-bg"><img src="' + project.image + '" alt="' + project.title + '" class="w-full h-full object-cover"><div class="absolute inset-0 bg-gradient-to-t from-swiss-ink/85 via-swiss-ink/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 sm:p-8"><p class="text-xs font-mono text-white/75 mb-1">' + project.category + ' · ' + project.year + ' · ' + project.client + '</p><h3 class="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">' + project.title + '</h3></div></div><div class="px-6 py-4 flex items-center justify-between gap-4 bg-white border-t border-swiss-border/70"><div><h3 class="font-display font-bold text-base sm:text-lg text-swiss-ink">' + project.title + '</h3><p class="text-xs text-swiss-muted mt-0.5">' + project.subtitle + '</p></div><div class="text-xs font-mono text-swiss-muted shrink-0">' + project.category + ' · ' + project.year + '</div></div>';
        card.addEventListener('click', () => openModal(project));
        portfolioGrid.appendChild(card);
      });
    }
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => { b.classList.remove('active', 'bg-swiss-blue', 'text-white'); b.classList.add('text-swiss-muted'); });
        btn.classList.add('active', 'bg-swiss-blue', 'text-white');
        btn.classList.remove('text-swiss-muted');
        renderProjects(btn.getAttribute('data-filter'));
      });
    });
    renderProjects('all');
    const modal = document.getElementById('caseStudyModal');
    function openModal(p) {
      document.getElementById('modalCategoryBadge').textContent = p.category;
      document.getElementById('modalYearBadge').textContent = p.year;
      document.getElementById('modalTitle').textContent = p.title;
      document.getElementById('modalSubtitle').textContent = p.subtitle;
      document.getElementById('modalMainImg').src = p.image;
      document.getElementById('modalSecondaryImg').src = p.secondaryImage;
      document.getElementById('modalClient').textContent = p.client;
      document.getElementById('modalYear').textContent = p.year;
      document.getElementById('modalRole').textContent = p.role;
      document.getElementById('modalChallenge').textContent = p.challenge;
      document.getElementById('modalSolution').textContent = p.solution;
      modal.classList.remove('hidden-modal');
      modal.classList.add('visible-modal');
    }
    document.getElementById('closeModalBtn').addEventListener('click', () => { modal.classList.add('hidden-modal'); modal.classList.remove('visible-modal'); });
    modal.addEventListener('click', (e) => { if (e.target === modal) { modal.classList.add('hidden-modal'); modal.classList.remove('visible-modal'); } });
    document.querySelectorAll('.accordion-item').forEach(item => {
      item.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.accordion-item').forEach(o => o.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    });
    document.getElementById('copyEmailBtn').addEventListener('click', () => {
      navigator.clipboard && navigator.clipboard.writeText('${escapeHtml(data.contact.email)}');
      document.getElementById('copyBtnLabel').textContent = 'Copied!';
      document.getElementById('copyToast').classList.remove('hidden');
      setTimeout(() => { document.getElementById('copyBtnLabel').textContent = 'Copy'; document.getElementById('copyToast').classList.add('hidden'); }, 2500);
    });
    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('mobileDrawer').classList.toggle('hidden');
    });
    const priceTabBtns = document.querySelectorAll('.price-tab-btn');
    const logoBlock = document.getElementById('logoPricelistBlock');
    const sosmedBlock = document.getElementById('sosmedPricelistBlock');
    priceTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-price-tab');
        priceTabBtns.forEach(b => { b.classList.remove('bg-swiss-blue', 'text-white'); b.classList.add('text-swiss-muted'); });
        btn.classList.add('bg-swiss-blue', 'text-white');
        btn.classList.remove('text-swiss-muted');
        if (mode === 'logo') {
          logoBlock.classList.remove('hidden');
          sosmedBlock.classList.add('hidden');
        } else if (mode === 'sosmed') {
          logoBlock.classList.add('hidden');
          sosmedBlock.classList.remove('hidden');
          sosmedBlock.classList.remove('mt-16', 'sm:mt-20', 'pt-14', 'border-t');
        } else {
          logoBlock.classList.remove('hidden');
          sosmedBlock.classList.remove('hidden');
          sosmedBlock.classList.add('mt-16', 'sm:mt-20', 'pt-14', 'border-t');
        }
      });
    });
  </script>
</body>
</html>`;
}
