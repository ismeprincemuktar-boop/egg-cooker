import React from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';

interface StickyBottomCtaProps {
  onOrderClick: () => void;
  offerPrice: number;
}

export const StickyBottomCta: React.FC<StickyBottomCtaProps> = ({ onOrderClick, offerPrice }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-amber-300 p-3 sm:p-4 shadow-2xl flex items-center justify-between gap-3 max-w-7xl mx-auto">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-lg border border-amber-300">
          🍳
        </div>
        <div>
          <div className="text-[11px] text-slate-600 font-semibold uppercase tracking-wider">
            Special Promo Price
          </div>
          <div className="text-lg sm:text-xl font-black font-mono text-amber-800 leading-tight">
            ₦{offerPrice.toLocaleString()}{' '}
            <span className="text-xs text-slate-400 line-through font-mono">₦30,000</span>
          </div>
        </div>
      </div>

      <button
        onClick={onOrderClick}
        className="px-5 sm:px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black text-xs sm:text-sm tracking-wide shadow-md shadow-amber-500/20 transform active:scale-95 transition-all flex items-center gap-2 flex-shrink-0"
      >
        <ShoppingBag className="w-4 h-4 fill-stone-950" />
        <span>ORDER NOW</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
