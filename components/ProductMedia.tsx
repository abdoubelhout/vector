'use client';

import { useState } from 'react';
import {
  Ear,
  Headphones,
  Home,
  Keyboard,
  Mouse,
  Speaker,
  Watch,
  Zap,
} from 'lucide-react';
import type { FallbackIconName } from '@/lib/catalog';

interface ProductMediaProps {
  src?: string;
  alt: string;
  fallbackIcon: FallbackIconName;
  seriesCode?: string;
  className?: string;
  imgClassName?: string;
  iconSize?: 'sm' | 'md' | 'lg';
}

function renderFallbackIcon(icon: FallbackIconName, sizeClass: string) {
  switch (icon) {
    case 'headphones':
      return <Headphones className={sizeClass} strokeWidth={1.6} />;
    case 'watch':
      return <Watch className={sizeClass} strokeWidth={1.6} />;
    case 'speaker':
      return <Speaker className={sizeClass} strokeWidth={1.6} />;
    case 'mouse':
      return <Mouse className={sizeClass} strokeWidth={1.6} />;
    case 'keyboard':
      return <Keyboard className={sizeClass} strokeWidth={1.6} />;
    case 'ear':
      return <Ear className={sizeClass} strokeWidth={1.6} />;
    case 'zap':
      return <Zap className={sizeClass} strokeWidth={1.6} />;
    case 'home':
      return <Home className={sizeClass} strokeWidth={1.6} />;
  }
}

export function ProductMedia({
  src,
  alt,
  fallbackIcon,
  seriesCode,
  className = '',
  imgClassName = '',
  iconSize = 'md',
}: ProductMediaProps) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#EAF3FF] ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  const iconSizeClass =
    iconSize === 'sm' ? 'h-7 w-7' : iconSize === 'lg' ? 'h-16 w-16' : 'h-12 w-12';
  const ringSizeClass =
    iconSize === 'sm' ? 'h-14 w-14' : iconSize === 'lg' ? 'h-28 w-28' : 'h-20 w-20';

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#EAF3FF] via-[#F6F9FF] to-[#EFE9FF] ${className}`}
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#BBD7FF]/35 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-[#6538D4]/15 blur-2xl" />
      <div
        className={`relative flex items-center justify-center rounded-3xl border border-white/80 bg-white/85 text-[#6538D4] shadow-sm backdrop-blur-sm ${ringSizeClass}`}
      >
        {renderFallbackIcon(fallbackIcon, iconSizeClass)}
      </div>
      {seriesCode ? (
        <span className="relative mt-3 rounded-full border border-[#D5E0F0] bg-white/80 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.12em] text-[#6B6E7E]">
          {seriesCode}
        </span>
      ) : null}
    </div>
  );
}
