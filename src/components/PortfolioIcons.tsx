import React from 'react';
import { BookOpen, Layers, PenTool, Sparkles } from 'lucide-react';
import { CollaboratorShape, ServiceIconType } from '../types/portfolio';

export const CollaboratorMark: React.FC<{ shape: CollaboratorShape }> = ({ shape }) => {
  switch (shape) {
    case 'circle':
      return (
        <svg className="w-4 h-4 text-[var(--swiss-accent)] shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
    case 'square':
      return (
        <svg
          className="w-4 h-4 text-[var(--swiss-accent)] shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <rect x="4" y="4" width="16" height="16" rx="3" />
        </svg>
      );
    case 'triangle':
      return (
        <svg
          className="w-4 h-4 text-[var(--swiss-accent)] shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="M4 19L12 5l8 14H4z" />
        </svg>
      );
    case 'cross':
      return (
        <svg
          className="w-4 h-4 text-[var(--swiss-accent)] shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="M12 2v20M2 12h20" />
        </svg>
      );
    case 'target':
      return (
        <svg
          className="w-4 h-4 text-[var(--swiss-accent)] shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'grid':
      return (
        <svg className="w-4 h-4 text-[var(--swiss-accent)] shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4z" />
        </svg>
      );
  }
};

export const ServiceIcon: React.FC<{ icon: ServiceIconType }> = ({ icon }) => {
  switch (icon) {
    case 'identity':
      return <Layers className="w-5 h-5" />;
    case 'editorial':
      return <BookOpen className="w-5 h-5" />;
    case 'direction':
      return <Sparkles className="w-5 h-5" />;
    case 'motion':
      return <PenTool className="w-5 h-5" />;
  }
};
