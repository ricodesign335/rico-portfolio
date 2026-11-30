export interface ToolBadgeMeta {
  logoUrl: string | null;
  subtitle: string;
  variant: 'contain' | 'canva-circle' | 'rounded-square' | 'monogram';
}

export function getToolBadgeMeta(toolName: string): ToolBadgeMeta {
  const lower = toolName.trim().toLowerCase();

  if (lower.includes('inkscape')) {
    return {
      logoUrl: '/assets/aistudio/image_85e96460.png',
      subtitle: 'Vector Graphics',
      variant: 'contain',
    };
  }

  if (lower.includes('canva')) {
    return {
      logoUrl: '/assets/aistudio/image_787060a2.png',
      subtitle: 'Visual Layout',
      variant: 'canva-circle',
    };
  }

  if (lower.includes('photoshop') || lower === 'ps' || lower.includes('adobe ps')) {
    return {
      logoUrl: '/assets/aistudio/image_778bb90d.png',
      subtitle: 'Photo & Retouch',
      variant: 'rounded-square',
    };
  }

  if (lower.includes('capcut')) {
    return {
      logoUrl: '/assets/aistudio/image_5074c0c5.png',
      subtitle: 'Video & Motion',
      variant: 'contain',
    };
  }

  return {
    logoUrl: null,
    subtitle: 'Creative Tool',
    variant: 'monogram',
  };
}
