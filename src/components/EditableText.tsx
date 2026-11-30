import React, { useEffect, useRef, useState } from 'react';

interface EditableTextProps {
  value: string;
  onChange: (nextValue: string) => void;
  isEditing: boolean;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'div';
  multiline?: boolean;
  className?: string;
  inputClassName?: string;
  placeholder?: string;
  darkSurface?: boolean;
  style?: React.CSSProperties;
}

export const EditableText: React.FC<EditableTextProps> = ({
  value,
  onChange,
  isEditing,
  as = 'span',
  multiline = false,
  className = '',
  inputClassName = '',
  placeholder = '',
  darkSurface = false,
  style,
}) => {
  const [active, setActive] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!active) {
      setDraft(value);
    }
  }, [value, active]);

  useEffect(() => {
    if (active) {
      if (multiline && textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
      } else if (!multiline && inputRef.current) {
        inputRef.current.focus();
        inputRef.current.select();
      }
    }
  }, [active, multiline]);

  const commit = () => {
    setActive(false);
    const trimmed = draft;
    if (trimmed !== value) {
      onChange(trimmed);
    }
  };

  if (!isEditing) {
    const Tag = as;
    return (
      <Tag className={className} style={style}>
        {value}
      </Tag>
    );
  }

  if (active) {
    const baseInputStyle = darkSurface
      ? 'bg-white/10 text-white border border-white/40 rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-[var(--swiss-accent)] w-full'
      : 'bg-white text-[#111111] border border-[var(--swiss-accent)] rounded-lg px-2 py-0.5 outline-none focus:ring-2 focus:ring-[var(--swiss-accent)]/30 w-full';

    if (multiline) {
      return (
        <textarea
          ref={textareaRef}
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value);
            e.target.style.height = 'auto';
            e.target.style.height = `${e.target.scrollHeight}px`;
          }}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setDraft(value);
              setActive(false);
            }
          }}
          rows={3}
          className={`${baseInputStyle} resize-none leading-relaxed ${className} ${inputClassName}`}
          placeholder={placeholder}
          style={style}
          onClick={(e) => e.stopPropagation()}
        />
      );
    }

    return (
      <input
        ref={inputRef}
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            commit();
          } else if (e.key === 'Escape') {
            setDraft(value);
            setActive(false);
          }
        }}
        className={`${baseInputStyle} ${className} ${inputClassName}`}
        placeholder={placeholder}
        style={style}
        onClick={(e) => e.stopPropagation()}
      />
    );
  }

  const Tag = as;
  const hoverRing = darkSurface
    ? 'hover:outline-white/50 hover:bg-white/5'
    : 'hover:outline-[var(--swiss-accent)]/60 hover:bg-[var(--swiss-accent)]/[0.04]';

  return (
    <Tag
      role="button"
      tabIndex={0}
      title="Klik untuk mengedit teks"
      onClick={(e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        setDraft(value);
        setActive(true);
      }}
      onKeyDown={(e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setDraft(value);
          setActive(true);
        }
      }}
      className={`${className} cursor-text rounded-md transition-all outline-1 outline-dashed outline-transparent ${hoverRing} focus-visible:outline-[var(--swiss-accent)]`}
      style={style}
    >
      {value || (placeholder ? <span className="opacity-40">{placeholder}</span> : null)}
    </Tag>
  );
};
