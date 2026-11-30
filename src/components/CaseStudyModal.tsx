import React, { useEffect } from 'react';
import { Pencil, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { EditableText } from './EditableText';
import { ResilientImage } from './ResilientImage';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  isEditing: boolean;
  onUpdateProject: (updated: ProjectItem) => void;
  onOpenProjectEditor: (projectId: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  isEditing,
  onUpdateProject,
  onOpenProjectEditor,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const updateField = <K extends keyof ProjectItem>(key: K, val: ProjectItem[K]) => {
    onUpdateProject({ ...project, [key]: val });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/75 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E2E2E2] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#E2E2E2] px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#555555] font-medium">
            <span className="font-bold text-[var(--swiss-accent)]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <div className="flex items-center gap-2">
            {isEditing && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenProjectEditor(project.id);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--swiss-accent)] text-white text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Details</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Case Study"
              className="w-9 h-9 rounded-full border border-[#E2E2E2] hover:bg-[#111111] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <EditableText
            as="h3"
            value={project.title}
            onChange={(val) => updateField('title', val)}
            isEditing={isEditing}
            className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-[#111111] block"
          />
          <EditableText
            as="p"
            value={project.subtitle}
            onChange={(val) => updateField('subtitle', val)}
            isEditing={isEditing}
            multiline
            className="text-sm sm:text-base text-[#555555] mt-2 block"
          />

          <div className="mt-6 rounded-2xl overflow-hidden border border-[#E2E2E2] bg-[#F8F8F8] aspect-[16/9]">
            <ResilientImage
              src={project.image}
              alt={project.title}
              fallbackTitle={project.title}
              className="w-full h-full object-cover"
              isEditing={isEditing}
              onImageChange={(url) => updateField('image', url)}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 my-8 p-5 rounded-2xl bg-[#F8F8F8] border border-[#E2E2E2]">
            <div>
              <p className="text-xs font-semibold text-[#555555]">Client</p>
              <EditableText
                as="p"
                value={project.client}
                onChange={(val) => updateField('client', val)}
                isEditing={isEditing}
                className="text-sm font-semibold text-[#111111] mt-1 block"
              />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#555555]">Year</p>
              <EditableText
                as="p"
                value={project.year}
                onChange={(val) => updateField('year', val)}
                isEditing={isEditing}
                className="text-sm font-semibold text-[#111111] mt-1 font-mono tabular-nums block"
              />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-xs font-semibold text-[#555555]">Role & Scope</p>
              <EditableText
                as="p"
                value={project.role}
                onChange={(val) => updateField('role', val)}
                isEditing={isEditing}
                className="text-sm font-semibold text-[#111111] mt-1 block"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-display font-bold text-base text-[#111111]">The Challenge</h4>
              <EditableText
                as="p"
                value={project.challenge}
                onChange={(val) => updateField('challenge', val)}
                isEditing={isEditing}
                multiline
                className="mt-3 text-sm text-[#555555] leading-relaxed block"
              />
            </div>
            <div>
              <h4 className="font-display font-bold text-base text-[var(--swiss-accent)]">
                The Solution
              </h4>
              <EditableText
                as="p"
                value={project.solution}
                onChange={(val) => updateField('solution', val)}
                isEditing={isEditing}
                multiline
                className="mt-3 text-sm text-[#555555] leading-relaxed block"
              />
            </div>
          </div>

          <div className="mt-8">
            <p className="text-xs font-semibold text-[#555555] mb-3">
              Visual Application & System Detail
            </p>
            <div className="rounded-2xl overflow-hidden border border-[#E2E2E2] bg-[#F8F8F8] aspect-[21/9]">
              <ResilientImage
                src={project.secondaryImage}
                alt={`${project.title} detail`}
                fallbackTitle={`${project.title} — System Detail`}
                className="w-full h-full object-cover"
                isEditing={isEditing}
                onImageChange={(url) => updateField('secondaryImage', url)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
