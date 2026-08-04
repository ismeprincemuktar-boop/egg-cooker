import React from 'react';
import { Sparkles, Zap, Star, ShieldCheck, Flame } from 'lucide-react';

interface SectionDividerProps {
  variant?: 'gold-node' | 'wave' | 'slant' | 'glowing-bar' | 'minimal-dots';
  icon?: 'sparkles' | 'zap' | 'star' | 'shield' | 'flame';
  className?: string;
  label?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
  variant = 'gold-node',
  icon = 'sparkles',
  className = '',
  label,
}) => {
  const getIcon = () => {
    switch (icon) {
      case 'zap': return <Zap className="w-4 h-4 text-amber-500 fill-amber-400 animate-pulse" />;
      case 'star': return <Star className="w-4 h-4 text-amber-500 fill-amber-400" />;
      case 'shield': return <ShieldCheck className="w-4 h-4 text-emerald-600" />;
      case 'flame': return <Flame className="w-4 h-4 text-orange-500 fill-orange-400" />;
      default: return <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />;
    }
  };

  if (variant === 'wave') {
    return (
      <div className={`w-full overflow-hidden leading-none select-none py-1 ${className}`}>
        <svg
          className="relative block w-full h-8 sm:h-12 text-amber-100/60"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C150,90 350,-40 550,50 C750,140 950,10 1200,60 L1200,120 L0,120 Z"
            fill="currentColor"
          ></path>
        </svg>
      </div>
    );
  }

  if (variant === 'slant') {
    return (
      <div className={`w-full overflow-hidden leading-none select-none py-1 ${className}`}>
        <svg
          className="relative block w-full h-6 sm:h-10 text-amber-500/10"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path d="M1200 0L0 120H1200V0Z" fill="currentColor"></path>
        </svg>
      </div>
    );
  }

  if (variant === 'glowing-bar') {
    return (
      <div className={`relative max-w-4xl mx-auto px-6 py-4 flex items-center justify-center ${className}`}>
        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-sm"></div>
        <div className="absolute w-32 h-1 bg-amber-400/50 rounded-full blur-xs"></div>
      </div>
    );
  }

  if (variant === 'minimal-dots') {
    return (
      <div className={`flex items-center justify-center gap-2 py-4 text-amber-400/80 ${className}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-xs"></span>
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
      </div>
    );
  }

  // Default: gold-node (High end badge divider)
  return (
    <div className={`relative max-w-5xl mx-auto px-4 py-3 my-1 flex items-center justify-center ${className}`}>
      {/* Left gradient line */}
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-300 to-amber-400/80"></div>
      
      {/* Center Badge Node */}
      <div className="mx-4 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-50 via-white to-orange-50 border border-amber-300/80 shadow-md flex items-center justify-center gap-2 text-xs font-black tracking-wider text-slate-800 uppercase">
        {getIcon()}
        {label && <span>{label}</span>}
      </div>

      {/* Right gradient line */}
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-amber-300 to-amber-400/80"></div>
    </div>
  );
};
