import React from 'react';
import {
  Download,
  Eye,
  Pencil,
  Redo2,
  SlidersHorizontal,
  Undo2,
} from 'lucide-react';

interface EditorBarProps {
  isEditing: boolean;
  onToggleEditing: (editing: boolean) => void;
  onOpenInspector: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onExportHtml: () => void;
  saveStatus: string;
}

export const EditorBar: React.FC<EditorBarProps> = ({
  isEditing,
  onToggleEditing,
  onOpenInspector,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onExportHtml,
  saveStatus,
}) => {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[95vw]">
      <div className="bg-[#111111] text-white border border-white/15 rounded-2xl px-2.5 py-2 shadow-2xl flex items-center gap-1.5 sm:gap-2">
        {/* Mode Switcher */}
        <div className="flex items-center bg-white/10 rounded-xl p-0.5 shrink-0">
          <button
            type="button"
            onClick={() => onToggleEditing(false)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              !isEditing
                ? 'bg-white text-[#111111]'
                : 'text-white/75 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleEditing(true)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isEditing
                ? 'bg-[var(--swiss-accent)] text-white'
                : 'text-white/75 hover:text-white'
            }`}
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Edit Mode</span>
          </button>
        </div>

        <div className="w-px h-5 bg-white/15 hidden sm:block" />

        {/* Inspector Drawer Trigger */}
        <button
          type="button"
          onClick={onOpenInspector}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Inspector</span>
        </button>

        {/* Undo / Redo */}
        <div className="hidden md:flex items-center gap-1">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title="Undo (Ctrl+Z)"
            className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30 transition-colors cursor-pointer"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            title="Redo (Ctrl+Y)"
            className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30 transition-colors cursor-pointer"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        {/* Save Status */}
        <span className="hidden lg:inline-block text-[11px] text-white/60 px-2 whitespace-nowrap">
          {saveStatus}
        </span>

        {/* Export Standalone HTML */}
        <button
          type="button"
          onClick={onExportHtml}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white text-[#111111] hover:bg-[var(--swiss-accent)] hover:text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export HTML</span>
        </button>
      </div>
    </div>
  );
};
