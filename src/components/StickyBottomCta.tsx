import React from 'react';
import { ShoppingCart } from 'lucide-react';

interface StickyBottomCtaProps {
  onOrderClick: () => void;
  offerPrice: number;
  originalPrice: number;
}

export const StickyBottomCta: React.FC<StickyBottomCtaProps> = ({
  onOrderClick,
  offerPrice,
  originalPrice,
}) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#021d3a]/95 backdrop-blur-md border-t border-[#f8e71c]/40 px-4 py-2.5 shadow-2xl">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="min-w-0">
            <div className="text-xs text-white/80 font-semibold truncate">
              Promo Price · Free Delivery
            </div>
            <div className="text-lg sm:text-xl font-black font-mono text-[#f8e71c] leading-tight">
              ₦{offerPrice.toLocaleString()}{' '}
              <span className="text-xs text-white/50 line-through font-mono">
                ₦{originalPrice.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onOrderClick}
          className="px-5 sm:px-7 py-2.5 rounded-full bg-[#f8e71c] hover:bg-[#fef08a] text-slate-950 font-black text-xs sm:text-sm tracking-tight shadow-lg active:scale-95 transition-all flex items-center gap-2 shrink-0 whitespace-nowrap cursor-pointer"
        >
          <ShoppingCart className="w-4 h-4 fill-slate-950" />
          <span>Order Now!</span>
        </button>
      </div>
    </div>
  );
};
