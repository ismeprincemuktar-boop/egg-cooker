import React from 'react';
import { Sparkles, ShieldCheck, Flame, Zap, Star } from 'lucide-react';

interface SectionDividerProps {
  variant?: 'gold-node' | 'glowing-bar' | 'slant' | 'minimal-dots';
  icon?: 'sparkles' | 'shield' | 'flame' | 'zap' | 'star';
  theme?: 'light-to-navy' | 'navy-to-light' | 'light' | 'navy';
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
  variant = 'gold-node',
  icon = 'sparkles',
  theme = 'light',
}) => {
  const getIcon = () => {
    switch (icon) {
      case 'shield':
        return <ShieldCheck className="w-4 h-4 text-[#021d3a]" />;
      case 'flame':
        return <Flame className="w-4 h-4 text-[#021d3a]" />;
      case 'zap':
        return <Zap className="w-4 h-4 text-[#021d3a]" />;
      case 'star':
        return <Star className="w-4 h-4 text-[#021d3a] fill-[#021d3a]" />;
      default:
        return <Sparkles className="w-4 h-4 text-[#021d3a]" />;
    }
  };

  if (variant === 'glowing-bar') {
    return (
      <div className={`w-full flex justify-center py-2 ${theme === 'navy' ? 'bg-[#021d3a]' : 'bg-white'}`}>
        <div className="w-24 h-1 rounded-full bg-gradient-to-r from-[#021d3a] via-[#f8e71c] to-[#021d3a] opacity-80" />
      </div>
    );
  }

  return (
    <div
      className={`w-full flex items-center justify-center px-6 py-4 ${
        theme === 'navy' ? 'bg-[#021d3a]' : 'bg-white'
      }`}
    >
      <div className="flex-1 h-px max-w-xs bg-gradient-to-r from-transparent to-[#f8e71c]/70" />
      <div className="mx-3 w-8 h-8 rounded-full bg-[#f8e71c] shadow-md flex items-center justify-center">
        {getIcon()}
      </div>
      <div className="flex-1 h-px max-w-xs bg-gradient-to-l from-transparent to-[#f8e71c]/70" />
    </div>
  );
};
