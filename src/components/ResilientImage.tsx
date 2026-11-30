import React, { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, Link2, Upload } from 'lucide-react';
import { processImageFile } from '../utils/imageUpload';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  isEditing?: boolean;
  onImageChange?: (nextUrl: string) => void;
  transparentBg?: boolean;
  allowOverflow?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  isEditing = false,
  onImageChange,
  transparentBg = false,
  allowOverflow = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const [showUrlPrompt, setShowUrlPrompt] = useState(false);
  const [urlDraft, setUrlDraft] = useState(src);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setHasError(false);
    setUrlDraft(src);
  }, [src]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onImageChange) return;
    try {
      setUploading(true);
      const dataUrl = await processImageFile(file);
      onImageChange(dataUrl);
      setHasError(false);
    } catch {
      // Ignore invalid file silently or keep existing image
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div
      className={`relative w-full h-full ${
        allowOverflow ? 'overflow-visible' : 'overflow-hidden'
      } ${transparentBg ? 'bg-transparent' : 'bg-[#EFEFEF]'}`}
    >
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F4F4F4] via-[#EAEAEA] to-[#E2E2E2] text-[#111111]">
          <div className="w-12 h-12 rounded-2xl border border-[#D4D4D4] bg-white flex items-center justify-center mb-3 text-[var(--swiss-accent)]">
            <ImageIcon className="w-5 h-5" />
          </div>
          <p className="font-display font-bold text-sm tracking-tight text-[#111111] max-w-[220px]">
            {fallbackTitle || alt}
          </p>
          <p className="text-xs text-[#666666] mt-1">Visual Preview</p>
        </div>
      )}

      {isEditing && onImageChange && (
        <div
          className="absolute top-3 right-3 z-20 flex items-center gap-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111111]/90 hover:bg-[var(--swiss-accent)] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{uploading ? 'Loading...' : 'Upload'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowUrlPrompt((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 hover:bg-white text-[#111111] border border-[#E2E2E2] text-xs font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            <Link2 className="w-3.5 h-3.5" />
            <span>URL</span>
          </button>
        </div>
      )}

      {isEditing && showUrlPrompt && onImageChange && (
        <div
          className="absolute inset-x-3 top-14 z-30 bg-white border border-[#E2E2E2] rounded-xl p-3 shadow-lg flex items-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <input
            type="url"
            value={urlDraft}
            onChange={(e) => setUrlDraft(e.target.value)}
            placeholder="https://..."
            className="flex-1 min-w-0 text-xs px-2.5 py-1.5 rounded-lg border border-[#E2E2E2] focus:border-[var(--swiss-accent)] outline-none text-[#111111]"
          />
          <button
            type="button"
            onClick={() => {
              if (urlDraft.trim()) {
                onImageChange(urlDraft.trim());
                setHasError(false);
              }
              setShowUrlPrompt(false);
            }}
            className="px-3 py-1.5 rounded-lg bg-[var(--swiss-accent)] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
};
