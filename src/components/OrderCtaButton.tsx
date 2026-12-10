import React from 'react';
import { ShoppingCart } from 'lucide-react';

interface OrderCtaButtonProps {
  onClick: () => void;
  label?: string;
  sublabel?: string;
  variant?: 'yellow' | 'navy';
  className?: string;
}

export const OrderCtaButton: React.FC<OrderCtaButtonProps> = ({
  onClick,
  label = 'Order Now!',
  sublabel = 'Free Delivery · Payment on Delivery',
  variant = 'yellow',
  className = '',
}) => {
  const isYellow = variant === 'yellow';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group w-full max-w-xs sm:max-w-sm mx-auto rounded-full px-8 py-3.5 sm:py-4 transition-all duration-200 active:scale-95 flex flex-col items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-300 ${
        isYellow
          ? 'bg-[#f8e71c] hover:bg-[#fef08a] text-slate-950 shadow-[0_12px_32px_rgba(248,231,28,0.28)]'
          : 'bg-[#021d3a] hover:bg-[#062b52] text-[#f8e71c] shadow-[0_12px_32px_rgba(2,29,58,0.25)] border-2 border-[#f8e71c]/40'
      } ${className}`}
    >
      <span className="flex items-center justify-center gap-2.5 text-xl sm:text-2xl font-black tracking-tight leading-none whitespace-nowrap">
        <ShoppingCart
          className={`w-6 h-6 sm:w-7 sm:h-7 transition-transform group-hover:-rotate-6 ${
            isYellow ? 'fill-slate-950 text-slate-950' : 'fill-[#f8e71c] text-[#f8e71c]'
          }`}
        />
        <span>{label}</span>
      </span>
      <span
        className={`mt-1 text-xs sm:text-sm font-semibold tracking-normal leading-tight ${
          isYellow ? 'text-slate-900' : 'text-white/90'
        }`}
      >
        {sublabel}
      </span>
    </button>
  );
};
