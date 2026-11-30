import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Download,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  CollaboratorShape,
  EditorTab,
  PortfolioData,
  ProjectItem,
  ServiceIconType,
} from '../types/portfolio';
import { processImageFile } from '../utils/imageUpload';

interface EditorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: EditorTab;
  onTabChange: (tab: EditorTab) => void;
  data: PortfolioData;
  onChange: (next: PortfolioData) => void;
  selectedProjectId: string | null;
  onSelectProjectId: (id: string | null) => void;
  onExportHtml: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onRequestReset: () => void;
}

const ACCENT_PRESETS = [
  { name: 'Swiss Blue', hex: '#0047FF' },
  { name: 'Signal Red', hex: '#E11D48' },
  { name: 'Forest', hex: '#059669' },
  { name: 'Ochre', hex: '#D97706' },
  { name: 'Carbon', hex: '#111111' },
];

const BG_PRESETS = [
  { name: 'Swiss Off-White', hex: '#F8F8F8' },
  { name: 'Gallery Pure', hex: '#FFFFFF' },
  { name: 'Warm Paper', hex: '#F4F2ED' },
];

const TABS: { id: EditorTab; label: string }[] = [
  { id: 'hero', label: 'Hero' },
  { id: 'work', label: 'Works' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'pricelist', label: 'Price List' },
  { id: 'contact', label: 'Contact' },
  { id: 'theme', label: 'Theme & Data' },
];

export const EditorDrawer: React.FC<EditorDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  onTabChange,
  data,
  onChange,
  selectedProjectId,
  onSelectProjectId,
  onExportHtml,
  onExportJson,
  onImportJson,
  onRequestReset,
}) => {
  const [newCategory, setNewCategory] = useState('');
  const [newTool, setNewTool] = useState('');
  const jsonInputRef = useRef<HTMLInputElement | null>(null);
  const heroPhotoFileRef = useRef<HTMLInputElement | null>(null);
  const portraitFileRef = useRef<HTMLInputElement | null>(null);
  const mainImgFileRef = useRef<HTMLInputElement | null>(null);
  const secImgFileRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const selectedProject =
    data.work.projects.find((p) => p.id === selectedProjectId) ||
    data.work.projects[0] ||
    null;

  const updateProject = (updated: ProjectItem) => {
    onChange({
      ...data,
      work: {
        ...data.work,
        projects: data.work.projects.map((p) => (p.id === updated.id ? updated : p)),
      },
    });
  };

  const addProject = () => {
    const newId = `project-${Date.now()}`;
    const defaultCat = data.work.categories[0] || 'Branding';
    const created: ProjectItem = {
      id: newId,
      title: 'New Visual Project',
      subtitle: 'Brief description of the design system and creative direction.',
      category: defaultCat,
      year: String(new Date().getFullYear()),
      client: 'Client Name',
      role: 'Graphic Designer & Art Director',
      layoutWidth: 'standard',
      image:
        'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=85',
      secondaryImage:
        'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=85',
      challenge: 'Jelaskan tantangan utama proyek desain ini.',
      solution: 'Jelaskan pendekatan grid, tipografi, dan solusi visual yang diterapkan.',
    };
    onChange({
      ...data,
      work: {
        ...data.work,
        projects: [created, ...data.work.projects],
      },
    });
    onSelectProjectId(newId);
  };

  const deleteProject = (id: string) => {
    const remaining = data.work.projects.filter((p) => p.id !== id);
    onChange({
      ...data,
      work: { ...data.work, projects: remaining },
    });
    onSelectProjectId(remaining[0]?.id || null);
  };

  const moveProject = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= data.work.projects.length) return;
    const copy = [...data.work.projects];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange({
      ...data,
      work: { ...data.work, projects: copy },
    });
  };

  const handleUploadImage = async (
    file: File | undefined,
    cb: (dataUrl: string) => void
  ) => {
    if (!file) return;
    try {
      const url = await processImageFile(file);
      cb(url);
    } catch {
      // Ignore invalid image file
    }
  };

  return (
    <aside
      className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[440px] bg-white border-l border-[#E2E2E2] shadow-2xl flex flex-col"
      aria-label="Portfolio Inspector"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#E2E2E2] flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-base text-[#111111]">
            Portfolio Inspector
          </h2>
          <p className="text-xs text-[#555555]">
            Edit konten, proyek, gambar, dan tema secara langsung.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Inspector"
          className="w-8 h-8 rounded-full border border-[#E2E2E2] hover:bg-[#111111] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Section Tabs */}
      <div className="px-4 py-2.5 border-b border-[#E2E2E2] bg-[#F8F8F8] flex items-center gap-1 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#111111] text-white'
                : 'text-[#555555] hover:text-[#111111] hover:bg-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Scrollable Inspector Body */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 pb-24">
        {/* HERO TAB */}
        {activeTab === 'hero' && (
          <div className="space-y-4">
            <Field label="Brand Wordmark">
              <input
                type="text"
                value={data.brandName}
                onChange={(e) => onChange({ ...data, brandName: e.target.value })}
                className={inputCls}
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Header WhatsApp CTA">
                <input
                  type="text"
                  value={data.navCtaLabel}
                  onChange={(e) => onChange({ ...data, navCtaLabel: e.target.value })}
                  className={inputCls}
                />
              </Field>
              <Field label="WhatsApp Number">
                <input
                  type="text"
                  value={data.whatsappNumber}
                  onChange={(e) => onChange({ ...data, whatsappNumber: e.target.value })}
                  placeholder="6281267765343"
                  className={inputCls}
                />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Availability Label">
                <input
                  type="text"
                  value={data.hero.availabilityHeading}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      hero: { ...data.hero, availabilityHeading: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Availability Value">
                <input
                  type="text"
                  value={data.hero.availabilityText}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      hero: { ...data.hero, availabilityText: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
            </div>
            <Field label="Background Display Name">
              <input
                type="text"
                value={data.hero.heroDisplayWord}
                onChange={(e) =>
                  onChange({
                    ...data,
                    hero: { ...data.hero, heroDisplayWord: e.target.value },
                  })
                }
                className={inputCls}
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Headline Line 1">
                <input
                  type="text"
                  value={data.hero.headlinePrefix}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      hero: { ...data.hero, headlinePrefix: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Headline Line 2">
                <input
                  type="text"
                  value={data.hero.headlineHighlight}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      hero: { ...data.hero, headlineHighlight: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
            </div>
            <Field label="Hero Primary Button">
              <input
                type="text"
                value={data.hero.ctaLabel}
                onChange={(e) =>
                  onChange({
                    ...data,
                    hero: { ...data.hero, ctaLabel: e.target.value },
                  })
                }
                className={inputCls}
              />
            </Field>
            <div className="grid grid-cols-3 gap-2">
              <Field label="Rating Score">
                <input
                  type="text"
                  value={data.hero.heroTrustCount}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      hero: { ...data.hero, heroTrustCount: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
              <div className="col-span-2">
                <Field label="Trust Caption">
                  <input
                    type="text"
                    value={data.hero.heroTrustText}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        hero: { ...data.hero, heroTrustText: e.target.value },
                      })
                    }
                    className={inputCls}
                  />
                </Field>
              </div>
            </div>
            <Field label="Testimonial Quote">
              <textarea
                rows={2}
                value={data.hero.testimonialQuote}
                onChange={(e) =>
                  onChange({
                    ...data,
                    hero: { ...data.hero, testimonialQuote: e.target.value },
                  })
                }
                className={inputCls}
              />
            </Field>
            <div className="grid grid-cols-2 gap-2.5">
              <Field label="Testimonial Author">
                <input
                  type="text"
                  value={data.hero.testimonialAuthor}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      hero: { ...data.hero, testimonialAuthor: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Author Role">
                <input
                  type="text"
                  value={data.hero.testimonialRole}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      hero: { ...data.hero, testimonialRole: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
            </div>

            <div className="pt-4 border-t border-[#E2E2E2] space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#111111] block">
                Hero Featured Photo
              </span>
              <Field label="Photo URL or Upload">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={data.hero.heroPhotoUrl}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        hero: { ...data.hero, heroPhotoUrl: e.target.value },
                      })
                    }
                    className={inputCls}
                  />
                  <input
                    ref={heroPhotoFileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleUploadImage(e.target.files?.[0], (url) =>
                        onChange({
                          ...data,
                          hero: { ...data.hero, heroPhotoUrl: url },
                        })
                      )
                    }
                  />
                  <button
                    type="button"
                    onClick={() => heroPhotoFileRef.current?.click()}
                    className="px-3 py-2 rounded-lg border border-[#E2E2E2] hover:border-[#111111] text-xs font-semibold shrink-0 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Upload
                  </button>
                </div>
              </Field>
              <div className="grid grid-cols-2 gap-2.5">
                <Field label="Photo Caption">
                  <input
                    type="text"
                    value={data.hero.heroPhotoCaption}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        hero: { ...data.hero, heroPhotoCaption: e.target.value },
                      })
                    }
                    className={inputCls}
                  />
                </Field>
                <Field label="Photo Subcaption">
                  <input
                    type="text"
                    value={data.hero.heroPhotoSubcaption}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        hero: { ...data.hero, heroPhotoSubcaption: e.target.value },
                      })
                    }
                    className={inputCls}
                  />
                </Field>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E2E2]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                  Collaborations ({data.hero.collaborations.length})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      hero: {
                        ...data.hero,
                        collaborations: [
                          ...data.hero.collaborations,
                          {
                            id: `col-${Date.now()}`,
                            name: 'New Partner',
                            shape: 'circle',
                          },
                        ],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--swiss-accent)] hover:underline cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add
                </button>
              </div>
              <div className="space-y-2">
                {data.hero.collaborations.map((col, idx) => (
                  <div key={col.id} className="flex items-center gap-2">
                    <select
                      value={col.shape}
                      onChange={(e) => {
                        const updated = [...data.hero.collaborations];
                        updated[idx] = {
                          ...col,
                          shape: e.target.value as CollaboratorShape,
                        };
                        onChange({
                          ...data,
                          hero: { ...data.hero, collaborations: updated },
                        });
                      }}
                      className="text-xs px-2 py-2 rounded-lg border border-[#E2E2E2] bg-white"
                    >
                      <option value="circle">Circle</option>
                      <option value="square">Square</option>
                      <option value="triangle">Triangle</option>
                      <option value="cross">Cross</option>
                      <option value="target">Target</option>
                      <option value="grid">Grid</option>
                    </select>
                    <input
                      type="text"
                      value={col.name}
                      onChange={(e) => {
                        const updated = [...data.hero.collaborations];
                        updated[idx] = { ...col, name: e.target.value };
                        onChange({
                          ...data,
                          hero: { ...data.hero, collaborations: updated },
                        });
                      }}
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          hero: {
                            ...data.hero,
                            collaborations: data.hero.collaborations.filter(
                              (c) => c.id !== col.id
                            ),
                          },
                        })
                      }
                      aria-label="Remove collaborator"
                      className="p-2 text-[#777777] hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* WORKS TAB */}
        {activeTab === 'work' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                Projects ({data.work.projects.length})
              </span>
              <button
                type="button"
                onClick={addProject}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--swiss-accent)] text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Project
              </button>
            </div>

            {/* Project list selector */}
            <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
              {data.work.projects.map((p, index) => {
                const isSelected = selectedProject?.id === p.id;
                return (
                  <div
                    key={p.id}
                    className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border transition-colors ${
                      isSelected
                        ? 'border-[var(--swiss-accent)] bg-[var(--swiss-accent)]/5'
                        : 'border-[#E2E2E2] bg-white hover:border-[#CCCCCC]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProjectId(p.id)}
                      className="flex-1 text-left min-w-0 cursor-pointer"
                    >
                      <p className="text-xs font-bold text-[#111111] truncate">{p.title}</p>
                      <p className="text-[11px] text-[#555555]">
                        {p.category} · {p.year}
                      </p>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => moveProject(index, -1)}
                        disabled={index === 0}
                        className="p-1 text-[#666666] hover:text-[#111111] disabled:opacity-30 cursor-pointer"
                        title="Move Up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveProject(index, 1)}
                        disabled={index === data.work.projects.length - 1}
                        className="p-1 text-[#666666] hover:text-[#111111] disabled:opacity-30 cursor-pointer"
                        title="Move Down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProject(p.id)}
                        className="p-1 text-[#666666] hover:text-rose-600 cursor-pointer"
                        title="Delete Project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {selectedProject && (
              <div className="pt-4 border-t border-[#E2E2E2] space-y-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--swiss-accent)]">
                  Editing: {selectedProject.title}
                </p>

                <Field label="Project Title">
                  <input
                    type="text"
                    value={selectedProject.title}
                    onChange={(e) =>
                      updateProject({ ...selectedProject, title: e.target.value })
                    }
                    className={inputCls}
                  />
                </Field>
                <Field label="Subtitle">
                  <textarea
                    rows={2}
                    value={selectedProject.subtitle}
                    onChange={(e) =>
                      updateProject({ ...selectedProject, subtitle: e.target.value })
                    }
                    className={inputCls}
                  />
                </Field>

                <div className="grid grid-cols-3 gap-2.5">
                  <Field label="Category">
                    <select
                      value={selectedProject.category}
                      onChange={(e) =>
                        updateProject({ ...selectedProject, category: e.target.value })
                      }
                      className={inputCls}
                    >
                      {data.work.categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Year">
                    <input
                      type="text"
                      value={selectedProject.year}
                      onChange={(e) =>
                        updateProject({ ...selectedProject, year: e.target.value })
                      }
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Grid Width">
                    <select
                      value={selectedProject.layoutWidth}
                      onChange={(e) =>
                        updateProject({
                          ...selectedProject,
                          layoutWidth: e.target.value as 'wide' | 'standard',
                        })
                      }
                      className={inputCls}
                    >
                      <option value="wide">Wide (7 col)</option>
                      <option value="standard">Standard (5 col)</option>
                    </select>
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Field label="Client">
                    <input
                      type="text"
                      value={selectedProject.client}
                      onChange={(e) =>
                        updateProject({ ...selectedProject, client: e.target.value })
                      }
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Role">
                    <input
                      type="text"
                      value={selectedProject.role}
                      onChange={(e) =>
                        updateProject({ ...selectedProject, role: e.target.value })
                      }
                      className={inputCls}
                    />
                  </Field>
                </div>

                {/* Main Image URL + Upload */}
                <Field label="Main Thumbnail Image">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={selectedProject.image}
                      onChange={(e) =>
                        updateProject({ ...selectedProject, image: e.target.value })
                      }
                      className={inputCls}
                    />
                    <input
                      ref={mainImgFileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleUploadImage(e.target.files?.[0], (url) =>
                          updateProject({ ...selectedProject, image: url })
                        )
                      }
                    />
                    <button
                      type="button"
                      onClick={() => mainImgFileRef.current?.click()}
                      className="px-3 py-2 rounded-lg border border-[#E2E2E2] hover:border-[#111111] text-xs font-semibold shrink-0 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Upload
                    </button>
                  </div>
                </Field>

                {/* Secondary Image URL + Upload */}
                <Field label="Detail / Secondary Image">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={selectedProject.secondaryImage}
                      onChange={(e) =>
                        updateProject({
                          ...selectedProject,
                          secondaryImage: e.target.value,
                        })
                      }
                      className={inputCls}
                    />
                    <input
                      ref={secImgFileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleUploadImage(e.target.files?.[0], (url) =>
                          updateProject({ ...selectedProject, secondaryImage: url })
                        )
                      }
                    />
                    <button
                      type="button"
                      onClick={() => secImgFileRef.current?.click()}
                      className="px-3 py-2 rounded-lg border border-[#E2E2E2] hover:border-[#111111] text-xs font-semibold shrink-0 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Upload
                    </button>
                  </div>
                </Field>

                <Field label="The Challenge">
                  <textarea
                    rows={3}
                    value={selectedProject.challenge}
                    onChange={(e) =>
                      updateProject({ ...selectedProject, challenge: e.target.value })
                    }
                    className={inputCls}
                  />
                </Field>
                <Field label="The Solution">
                  <textarea
                    rows={3}
                    value={selectedProject.solution}
                    onChange={(e) =>
                      updateProject({ ...selectedProject, solution: e.target.value })
                    }
                    className={inputCls}
                  />
                </Field>
              </div>
            )}

            {/* Category Manager */}
            <div className="pt-4 border-t border-[#E2E2E2]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#111111] block mb-2.5">
                Filter Categories
              </span>
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {data.work.categories.map((cat) => (
                  <span
                    key={cat}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F8F8F8] border border-[#E2E2E2] text-xs font-medium"
                  >
                    {cat}
                    {data.work.categories.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...data,
                            work: {
                              ...data.work,
                              categories: data.work.categories.filter((c) => c !== cat),
                            },
                          })
                        }
                        className="text-[#777777] hover:text-rose-600 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Add category (e.g. Packaging)"
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() => {
                    const trimmed = newCategory.trim();
                    if (trimmed && !data.work.categories.includes(trimmed)) {
                      onChange({
                        ...data,
                        work: {
                          ...data.work,
                          categories: [...data.work.categories, trimmed],
                        },
                      });
                      setNewCategory('');
                    }
                  }}
                  className="px-3 py-2 rounded-lg bg-[#111111] text-white text-xs font-semibold shrink-0 cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ABOUT TAB */}
        {activeTab === 'about' && (
          <div className="space-y-4">
            <Field label="Portrait Image">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={data.about.portraitUrl}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      about: { ...data.about, portraitUrl: e.target.value },
                    })
                  }
                  className={inputCls}
                />
                <input
                  ref={portraitFileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleUploadImage(e.target.files?.[0], (url) =>
                      onChange({
                        ...data,
                        about: { ...data.about, portraitUrl: url },
                      })
                    )
                  }
                />
                <button
                  type="button"
                  onClick={() => portraitFileRef.current?.click()}
                  className="px-3 py-2 rounded-lg border border-[#E2E2E2] hover:border-[#111111] text-xs font-semibold shrink-0 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Upload
                </button>
              </div>
            </Field>

            <div className="grid grid-cols-3 gap-2">
              <Field label="Name">
                <input
                  type="text"
                  value={data.about.portraitName}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      about: { ...data.about, portraitName: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Title">
                <input
                  type="text"
                  value={data.about.portraitRole}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      about: { ...data.about, portraitRole: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Est.">
                <input
                  type="text"
                  value={data.about.portraitEst}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      about: { ...data.about, portraitEst: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
            </div>

            <Field label="About Bio">
              <textarea
                rows={4}
                value={data.about.bio}
                onChange={(e) =>
                  onChange({
                    ...data,
                    about: { ...data.about, bio: e.target.value },
                  })
                }
                className={inputCls}
              />
            </Field>

            {/* Metrics */}
            <div className="pt-3 border-t border-[#E2E2E2] space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#111111] block">
                Metric Cards
              </span>
              {data.about.metrics.map((m, idx) => (
                <div
                  key={m.id}
                  className="p-3 rounded-xl border border-[#E2E2E2] bg-[#F8F8F8] grid grid-cols-3 gap-2"
                >
                  <input
                    type="text"
                    value={m.value}
                    onChange={(e) => {
                      const next = [...data.about.metrics];
                      next[idx] = { ...m, value: e.target.value };
                      onChange({ ...data, about: { ...data.about, metrics: next } });
                    }}
                    placeholder="8+"
                    className={inputCls}
                  />
                  <input
                    type="text"
                    value={m.label}
                    onChange={(e) => {
                      const next = [...data.about.metrics];
                      next[idx] = { ...m, label: e.target.value };
                      onChange({ ...data, about: { ...data.about, metrics: next } });
                    }}
                    placeholder="Label"
                    className={inputCls}
                  />
                  <input
                    type="text"
                    value={m.sublabel}
                    onChange={(e) => {
                      const next = [...data.about.metrics];
                      next[idx] = { ...m, sublabel: e.target.value };
                      onChange({ ...data, about: { ...data.about, metrics: next } });
                    }}
                    placeholder="Sublabel"
                    className={inputCls}
                  />
                </div>
              ))}
            </div>

            {/* Design Tools */}
            <div className="pt-3 border-t border-[#E2E2E2] space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#111111] block">
                Design Stack & Tools
              </span>
              <div className="flex flex-wrap gap-1.5">
                {data.about.tools.map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#F8F8F8] border border-[#E2E2E2] text-xs font-medium"
                  >
                    {tool}
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          about: {
                            ...data.about,
                            tools: data.about.tools.filter((t) => t !== tool),
                          },
                        })
                      }
                      className="text-[#777777] hover:text-rose-600 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTool}
                  onChange={(e) => setNewTool(e.target.value)}
                  placeholder="Add tool (e.g. Blender)"
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() => {
                    const trimmed = newTool.trim();
                    if (trimmed && !data.about.tools.includes(trimmed)) {
                      onChange({
                        ...data,
                        about: { ...data.about, tools: [...data.about.tools, trimmed] },
                      });
                      setNewTool('');
                    }
                  }}
                  className="px-3 py-2 rounded-lg bg-[#111111] text-white text-xs font-semibold shrink-0 cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === 'services' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                Services ({data.services.items.length})
              </span>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...data,
                    services: {
                      ...data.services,
                      items: [
                        ...data.services.items,
                        {
                          id: `srv-${Date.now()}`,
                          title: 'New Design Service',
                          summary: 'Short one-line service overview.',
                          description: 'Detailed deliverables and workflow explanation.',
                          tags: ['Deliverable 1', 'Deliverable 2'],
                          icon: 'identity',
                        },
                      ],
                    },
                  })
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--swiss-accent)] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Service
              </button>
            </div>

            {data.services.items.map((srv, idx) => (
              <div
                key={srv.id}
                className="p-3.5 rounded-xl border border-[#E2E2E2] bg-[#F8F8F8] space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <select
                    value={srv.icon}
                    onChange={(e) => {
                      const next = [...data.services.items];
                      next[idx] = { ...srv, icon: e.target.value as ServiceIconType };
                      onChange({
                        ...data,
                        services: { ...data.services, items: next },
                      });
                    }}
                    className="text-xs px-2 py-1.5 rounded-lg border border-[#E2E2E2] bg-white"
                  >
                    <option value="identity">Identity Icon</option>
                    <option value="editorial">Editorial Icon</option>
                    <option value="direction">Direction Icon</option>
                    <option value="motion">Motion Icon</option>
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        services: {
                          ...data.services,
                          items: data.services.items.filter((s) => s.id !== srv.id),
                        },
                      })
                    }
                    className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove
                  </button>
                </div>

                <input
                  type="text"
                  value={srv.title}
                  onChange={(e) => {
                    const next = [...data.services.items];
                    next[idx] = { ...srv, title: e.target.value };
                    onChange({ ...data, services: { ...data.services, items: next } });
                  }}
                  placeholder="Service Title"
                  className={inputCls}
                />
                <input
                  type="text"
                  value={srv.summary}
                  onChange={(e) => {
                    const next = [...data.services.items];
                    next[idx] = { ...srv, summary: e.target.value };
                    onChange({ ...data, services: { ...data.services, items: next } });
                  }}
                  placeholder="Short Summary"
                  className={inputCls}
                />
                <textarea
                  rows={2}
                  value={srv.description}
                  onChange={(e) => {
                    const next = [...data.services.items];
                    next[idx] = { ...srv, description: e.target.value };
                    onChange({ ...data, services: { ...data.services, items: next } });
                  }}
                  placeholder="Detailed description"
                  className={inputCls}
                />
                <Field label="Deliverables (comma separated)">
                  <input
                    type="text"
                    value={srv.tags.join(', ')}
                    onChange={(e) => {
                      const next = [...data.services.items];
                      next[idx] = {
                        ...srv,
                        tags: e.target.value
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean),
                      };
                      onChange({ ...data, services: { ...data.services, items: next } });
                    }}
                    className={inputCls}
                  />
                </Field>
              </div>
            ))}
          </div>
        )}

        {/* PRICE LIST TAB */}
        {activeTab === 'pricelist' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2.5">
              <Field label="Heading Prefix">
                <input
                  type="text"
                  value={data.priceList.headingPrefix}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      priceList: { ...data.priceList, headingPrefix: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Heading Accent">
                <input
                  type="text"
                  value={data.priceList.headingHighlight}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      priceList: {
                        ...data.priceList,
                        headingHighlight: e.target.value,
                      },
                    })
                  }
                  className={inputCls}
                />
              </Field>
            </div>
            <Field label="Section Description">
              <textarea
                rows={2}
                value={data.priceList.description}
                onChange={(e) =>
                  onChange({
                    ...data,
                    priceList: { ...data.priceList, description: e.target.value },
                  })
                }
                className={inputCls}
              />
            </Field>

            <div className="pt-3 border-t border-[#E2E2E2] flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                Pricing Packages ({data.priceList.tiers.length})
              </span>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...data,
                    priceList: {
                      ...data.priceList,
                      tiers: [
                        ...data.priceList.tiers,
                        {
                          id: `tier-${Date.now()}`,
                          name: 'Custom',
                          subtitle: 'Paket desain khusus sesuai kebutuhan brand Anda',
                          price: '1500K',
                          featured: false,
                          featuredLabel: '',
                          ctaLabel: 'Pilih Paket Custom',
                          features: [
                            { id: `f-${Date.now()}-1`, text: '3 Konsep Logo', included: true },
                            { id: `f-${Date.now()}-2`, text: 'Unlimited Revisi', included: true },
                          ],
                        },
                      ],
                    },
                  })
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--swiss-accent)] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Package
              </button>
            </div>

            {data.priceList.tiers.map((tier, tIdx) => (
              <div
                key={tier.id}
                className="p-3.5 rounded-xl border border-[#E2E2E2] bg-[#F8F8F8] space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#111111] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tier.featured}
                      onChange={(e) => {
                        const next = [...data.priceList.tiers];
                        next[tIdx] = { ...tier, featured: e.target.checked };
                        onChange({
                          ...data,
                          priceList: { ...data.priceList, tiers: next },
                        });
                      }}
                    />
                    <span>Highlight Dark Card (Featured)</span>
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        priceList: {
                          ...data.priceList,
                          tiers: data.priceList.tiers.filter((t) => t.id !== tier.id),
                        },
                      })
                    }
                    className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Field label="Package Name">
                    <input
                      type="text"
                      value={tier.name}
                      onChange={(e) => {
                        const next = [...data.priceList.tiers];
                        next[tIdx] = { ...tier, name: e.target.value };
                        onChange({
                          ...data,
                          priceList: { ...data.priceList, tiers: next },
                        });
                      }}
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Price (e.g. 650K)">
                    <input
                      type="text"
                      value={tier.price}
                      onChange={(e) => {
                        const next = [...data.priceList.tiers];
                        next[tIdx] = { ...tier, price: e.target.value };
                        onChange({
                          ...data,
                          priceList: { ...data.priceList, tiers: next },
                        });
                      }}
                      className={inputCls}
                    />
                  </Field>
                </div>

                <Field label="Subtitle">
                  <input
                    type="text"
                    value={tier.subtitle}
                    onChange={(e) => {
                      const next = [...data.priceList.tiers];
                      next[tIdx] = { ...tier, subtitle: e.target.value };
                      onChange({
                        ...data,
                        priceList: { ...data.priceList, tiers: next },
                      });
                    }}
                    className={inputCls}
                  />
                </Field>

                <div className="grid grid-cols-2 gap-2">
                  <Field label="Badge Label (Optional)">
                    <input
                      type="text"
                      value={tier.featuredLabel}
                      onChange={(e) => {
                        const next = [...data.priceList.tiers];
                        next[tIdx] = { ...tier, featuredLabel: e.target.value };
                        onChange({
                          ...data,
                          priceList: { ...data.priceList, tiers: next },
                        });
                      }}
                      placeholder="Pilihan Terfavorit"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Button Text">
                    <input
                      type="text"
                      value={tier.ctaLabel}
                      onChange={(e) => {
                        const next = [...data.priceList.tiers];
                        next[tIdx] = { ...tier, ctaLabel: e.target.value };
                        onChange({
                          ...data,
                          priceList: { ...data.priceList, tiers: next },
                        });
                      }}
                      className={inputCls}
                    />
                  </Field>
                </div>

                {/* Feature checklist */}
                <div className="pt-2 border-t border-[#E2E2E2] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#555555]">
                      Checklist Features
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...data.priceList.tiers];
                        next[tIdx] = {
                          ...tier,
                          features: [
                            ...tier.features,
                            {
                              id: `f-${Date.now()}`,
                              text: 'New Feature',
                              included: true,
                            },
                          ],
                        };
                        onChange({
                          ...data,
                          priceList: { ...data.priceList, tiers: next },
                        });
                      }}
                      className="text-[11px] font-semibold text-[var(--swiss-accent)] inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" /> Add Item
                    </button>
                  </div>
                  {tier.features.map((feat, fIdx) => (
                    <div key={feat.id} className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const nextTiers = [...data.priceList.tiers];
                          const nextFeats = [...tier.features];
                          nextFeats[fIdx] = { ...feat, included: !feat.included };
                          nextTiers[tIdx] = { ...tier, features: nextFeats };
                          onChange({
                            ...data,
                            priceList: { ...data.priceList, tiers: nextTiers },
                          });
                        }}
                        title={feat.included ? 'Included (✓)' : 'Excluded (✕)'}
                        className={`w-7 h-7 rounded-md text-xs font-bold shrink-0 flex items-center justify-center cursor-pointer ${
                          feat.included
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#E2E2E2] text-[#666666]'
                        }`}
                      >
                        {feat.included ? '✓' : '✕'}
                      </button>
                      <input
                        type="text"
                        value={feat.text}
                        onChange={(e) => {
                          const nextTiers = [...data.priceList.tiers];
                          const nextFeats = [...tier.features];
                          nextFeats[fIdx] = { ...feat, text: e.target.value };
                          nextTiers[tIdx] = { ...tier, features: nextFeats };
                          onChange({
                            ...data,
                            priceList: { ...data.priceList, tiers: nextTiers },
                          });
                        }}
                        className={inputCls}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const nextTiers = [...data.priceList.tiers];
                          nextTiers[tIdx] = {
                            ...tier,
                            features: tier.features.filter((f) => f.id !== feat.id),
                          };
                          onChange({
                            ...data,
                            priceList: { ...data.priceList, tiers: nextTiers },
                          });
                        }}
                        className="p-1.5 text-[#777777] hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Sosmed Design Packages */}
            <div className="pt-5 mt-3 border-t-2 border-[#DCE7FF] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--swiss-accent)]">
                  Sosmed Design Packages ({data.priceList.sosmedTiers.length})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      priceList: {
                        ...data.priceList,
                        sosmedTiers: [
                          ...data.priceList.sosmedTiers,
                          {
                            id: `sosmed-${Date.now()}`,
                            name: 'Paket Custom Sosmed',
                            subtitle: 'Layanan Desain Custom',
                            price: 'Rp 250.000',
                            featured: false,
                            featuredLabel: '',
                            ctaLabel: 'Pilih Paket',
                            icon: 'leaf',
                            layout: 'row3',
                            features: [
                              { id: `sf-${Date.now()}-1`, text: 'Desain Feed Instagram', included: true },
                              { id: `sf-${Date.now()}-2`, text: 'File JPG / PNG', included: true },
                            ],
                          },
                        ],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--swiss-accent)] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Sosmed Package
                </button>
              </div>

              {data.priceList.sosmedTiers.map((tier, sIdx) => (
                <div
                  key={tier.id}
                  className="p-3.5 rounded-xl border border-[#DCE7FF] bg-[#F4F8FF] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#111111] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={tier.featured}
                        onChange={(e) => {
                          const next = [...data.priceList.sosmedTiers];
                          next[sIdx] = { ...tier, featured: e.target.checked };
                          onChange({
                            ...data,
                            priceList: { ...data.priceList, sosmedTiers: next },
                          });
                        }}
                      />
                      <span>Highlight Blue Card (Featured)</span>
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          priceList: {
                            ...data.priceList,
                            sosmedTiers: data.priceList.sosmedTiers.filter((t) => t.id !== tier.id),
                          },
                        })
                      }
                      className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Field label="Package Name">
                      <input
                        type="text"
                        value={tier.name}
                        onChange={(e) => {
                          const next = [...data.priceList.sosmedTiers];
                          next[sIdx] = { ...tier, name: e.target.value };
                          onChange({
                            ...data,
                            priceList: { ...data.priceList, sosmedTiers: next },
                          });
                        }}
                        className={inputCls}
                      />
                    </Field>
                    <Field label="Price (e.g. Rp 350.000)">
                      <input
                        type="text"
                        value={tier.price}
                        onChange={(e) => {
                          const next = [...data.priceList.sosmedTiers];
                          next[sIdx] = { ...tier, price: e.target.value };
                          onChange({
                            ...data,
                            priceList: { ...data.priceList, sosmedTiers: next },
                          });
                        }}
                        className={inputCls}
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Field label="Subtitle">
                      <input
                        type="text"
                        value={tier.subtitle}
                        onChange={(e) => {
                          const next = [...data.priceList.sosmedTiers];
                          next[sIdx] = { ...tier, subtitle: e.target.value };
                          onChange({
                            ...data,
                            priceList: { ...data.priceList, sosmedTiers: next },
                          });
                        }}
                        className={inputCls}
                      />
                    </Field>
                    <Field label="Row Layout">
                      <select
                        value={tier.layout || 'row3'}
                        onChange={(e) => {
                          const next = [...data.priceList.sosmedTiers];
                          next[sIdx] = {
                            ...tier,
                            layout: e.target.value as 'row3' | 'row2',
                          };
                          onChange({
                            ...data,
                            priceList: { ...data.priceList, sosmedTiers: next },
                          });
                        }}
                        className={inputCls}
                      >
                        <option value="row3">Top Row (3 Columns)</option>
                        <option value="row2">Monthly Row (2 Wide)</option>
                      </select>
                    </Field>
                  </div>

                  <div className="pt-2 border-t border-[#DCE7FF] space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[#555555]">
                        Included Items
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...data.priceList.sosmedTiers];
                          next[sIdx] = {
                            ...tier,
                            features: [
                              ...tier.features,
                              {
                                id: `sf-${Date.now()}`,
                                text: 'New Included Item',
                                included: true,
                              },
                            ],
                          };
                          onChange({
                            ...data,
                            priceList: { ...data.priceList, sosmedTiers: next },
                          });
                        }}
                        className="text-[11px] font-semibold text-[var(--swiss-accent)] inline-flex items-center gap-0.5 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" /> Add Item
                      </button>
                    </div>
                    {tier.features.map((feat, fIdx) => (
                      <div key={feat.id} className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={feat.text}
                          onChange={(e) => {
                            const nextTiers = [...data.priceList.sosmedTiers];
                            const nextFeats = [...tier.features];
                            nextFeats[fIdx] = { ...feat, text: e.target.value };
                            nextTiers[sIdx] = { ...tier, features: nextFeats };
                            onChange({
                              ...data,
                              priceList: { ...data.priceList, sosmedTiers: nextTiers },
                            });
                          }}
                          className={inputCls}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const nextTiers = [...data.priceList.sosmedTiers];
                            nextTiers[sIdx] = {
                              ...tier,
                              features: tier.features.filter((f) => f.id !== feat.id),
                            };
                            onChange({
                              ...data,
                              priceList: { ...data.priceList, sosmedTiers: nextTiers },
                            });
                          }}
                          className="p-1.5 text-[#777777] hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONTACT TAB */}
        {activeTab === 'contact' && (
          <div className="space-y-4">
            <Field label="Footer Brand (Bottom Left)">
              <input
                type="text"
                value={data.contact.footerBrand ?? data.brandName}
                onChange={(e) =>
                  onChange({
                    ...data,
                    contact: { ...data.contact, footerBrand: e.target.value },
                  })
                }
                className={inputCls}
              />
            </Field>
            <Field label="Email Address">
              <input
                type="email"
                value={data.contact.email}
                onChange={(e) =>
                  onChange({
                    ...data,
                    contact: { ...data.contact, email: e.target.value },
                  })
                }
                className={inputCls}
              />
            </Field>
            <Field label="Response Time Note">
              <input
                type="text"
                value={data.contact.responseNote}
                onChange={(e) =>
                  onChange({
                    ...data,
                    contact: { ...data.contact, responseNote: e.target.value },
                  })
                }
                className={inputCls}
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Headline Prefix">
                <input
                  type="text"
                  value={data.contact.headingPrefix}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      contact: { ...data.contact, headingPrefix: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Headline Accent">
                <input
                  type="text"
                  value={data.contact.headingHighlight}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      contact: { ...data.contact, headingHighlight: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
            </div>
            <Field label="Contact Description">
              <textarea
                rows={3}
                value={data.contact.description}
                onChange={(e) =>
                  onChange({
                    ...data,
                    contact: { ...data.contact, description: e.target.value },
                  })
                }
                className={inputCls}
              />
            </Field>
            <Field label="Copyright Text">
              <input
                type="text"
                value={data.contact.copyrightText}
                onChange={(e) =>
                  onChange({
                    ...data,
                    contact: { ...data.contact, copyrightText: e.target.value },
                  })
                }
                className={inputCls}
              />
            </Field>

            <div className="pt-3 border-t border-[#E2E2E2] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                  Social Links
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      contact: {
                        ...data.contact,
                        socialLinks: [
                          ...data.contact.socialLinks,
                          { id: `soc-${Date.now()}`, label: 'Dribbble', url: 'https://dribbble.com' },
                        ],
                      },
                    })
                  }
                  className="text-xs font-semibold text-[var(--swiss-accent)] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
              {data.contact.socialLinks.map((soc, idx) => (
                <div key={soc.id} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={soc.label}
                    onChange={(e) => {
                      const next = [...data.contact.socialLinks];
                      next[idx] = { ...soc, label: e.target.value };
                      onChange({
                        ...data,
                        contact: { ...data.contact, socialLinks: next },
                      });
                    }}
                    className={`${inputCls} max-w-[110px]`}
                    placeholder="Label"
                  />
                  <input
                    type="url"
                    value={soc.url}
                    onChange={(e) => {
                      const next = [...data.contact.socialLinks];
                      next[idx] = { ...soc, url: e.target.value };
                      onChange({
                        ...data,
                        contact: { ...data.contact, socialLinks: next },
                      });
                    }}
                    className={inputCls}
                    placeholder="https://..."
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        contact: {
                          ...data.contact,
                          socialLinks: data.contact.socialLinks.filter(
                            (s) => s.id !== soc.id
                          ),
                        },
                      })
                    }
                    className="p-1.5 text-[#777777] hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* THEME & DATA TAB */}
        {activeTab === 'theme' && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#111111] block mb-2.5">
                Accent Color
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {ACCENT_PRESETS.map((preset) => {
                  const active =
                    data.theme.accentColor.toLowerCase() === preset.hex.toLowerCase();
                  return (
                    <button
                      key={preset.hex}
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          theme: { ...data.theme, accentColor: preset.hex },
                        })
                      }
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                        active
                          ? 'border-[#111111] bg-[#111111] text-white'
                          : 'border-[#E2E2E2] bg-white text-[#111111] hover:border-[#999999]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: preset.hex }}
                      />
                      <span>{preset.name}</span>
                      {active && <Check className="w-3 h-3" />}
                    </button>
                  );
                })}
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#E2E2E2] text-xs font-semibold cursor-pointer">
                  <span>Custom</span>
                  <input
                    type="color"
                    value={data.theme.accentColor}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        theme: { ...data.theme, accentColor: e.target.value },
                      })
                    }
                    className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent p-0"
                  />
                </label>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#111111] block mb-2.5">
                Canvas Background
              </span>
              <div className="grid grid-cols-3 gap-2">
                {BG_PRESETS.map((bg) => {
                  const active =
                    data.theme.backgroundColor.toLowerCase() === bg.hex.toLowerCase();
                  return (
                    <button
                      key={bg.hex}
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          theme: { ...data.theme, backgroundColor: bg.hex },
                        })
                      }
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#111111] ring-1 ring-[#111111]'
                          : 'border-[#E2E2E2] hover:border-[#999999]'
                      }`}
                    >
                      <div
                        className="w-full h-7 rounded-md border border-[#E2E2E2] mb-1.5"
                        style={{ backgroundColor: bg.hex }}
                      />
                      <p className="text-[11px] font-semibold text-[#111111]">{bg.name}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl border border-[#E2E2E2] bg-[#F8F8F8]">
              <div>
                <p className="text-xs font-bold text-[#111111]">Swiss Grid Lines</p>
                <p className="text-[11px] text-[#555555]">
                  Subtle architectural grid on hero background
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={data.theme.showGridPattern}
                onClick={() =>
                  onChange({
                    ...data,
                    theme: {
                      ...data.theme,
                      showGridPattern: !data.theme.showGridPattern,
                    },
                  })
                }
                className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer ${
                  data.theme.showGridPattern ? 'bg-[var(--swiss-accent)]' : 'bg-[#CCCCCC]'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    data.theme.showGridPattern ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="pt-4 border-t border-[#E2E2E2] space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#111111] block">
                Export & Backup
              </span>
              <button
                type="button"
                onClick={onExportHtml}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--swiss-accent)] text-white text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Standalone HTML File</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onExportJson}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[#E2E2E2] hover:border-[#111111] text-xs font-semibold text-[#111111] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Save JSON</span>
                </button>
                <button
                  type="button"
                  onClick={() => jsonInputRef.current?.click()}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[#E2E2E2] hover:border-[#111111] text-xs font-semibold text-[#111111] cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Load JSON</span>
                </button>
                <input
                  ref={jsonInputRef}
                  type="file"
                  accept="application/json,.json"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onImportJson(file);
                    if (jsonInputRef.current) jsonInputRef.current.value = '';
                  }}
                />
              </div>

              <button
                type="button"
                onClick={onRequestReset}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Original Portfolio</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

const inputCls =
  'w-full text-xs px-3 py-2 rounded-lg border border-[#E2E2E2] bg-white text-[#111111] focus:border-[var(--swiss-accent)] outline-none transition-colors';

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({
  label,
  children,
}) => (
  <label className="block space-y-1">
    <span className="text-[11px] font-semibold text-[#555555] block">{label}</span>
    {children}
  </label>
);
