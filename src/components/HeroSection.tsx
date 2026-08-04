import React from 'react';
import { ShoppingBag, ArrowRight, ShieldCheck, Truck, Star, Sparkles } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';

interface HeroSectionProps {
  onOrderClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOrderClick }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/40 via-white to-stone-50 text-slate-900 pt-8 pb-12 px-4 sm:px-6 lg:px-8 border-b border-amber-100">
      {/* Background Subtle Radial Decor */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
        {/* Rating Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300 text-amber-950 text-xs sm:text-sm font-bold shadow-xs">
          <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
          <span>Rated 4.9/5 by 14,800+ Nigerian Homes</span>
        </div>

        {/* 1. Large Bold Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] text-slate-900 max-w-4xl mx-auto">
          Perfect Hard & Soft Boiled Eggs in 8 Minutes —{' '}
          <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
            Zero Stress, Zero Peeling Fuss
          </span>
        </h1>

        {/* 2. Short Emotional Subheadline */}
        <p className="text-lg sm:text-2xl lg:text-3xl font-semibold text-slate-700 max-w-3xl mx-auto leading-relaxed">
          Stop watching boiling pots or burning gas. Just pour water, press start, and enjoy effortless morning breakfasts every single day.
        </p>

        {/* 3. Large Video Placeholder: VIDEO 1 */}
        <div className="pt-2 pb-4">
          <div className="max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-300 bg-slate-900 aspect-[9/16] sm:aspect-square">
            <MediaPlaceholder
              id="VIDEO 1"
              type="video"
              aspectRatio="aspect-square"
              className="w-full h-full"
              description="See how fast & easy morning egg boiling is"
            />
          </div>
        </div>

        {/* CTA Container */}
        <div className="max-w-md mx-auto space-y-3 pt-2">
          {/* 4. Primary CTA Button */}
          <button
            onClick={onOrderClick}
            className="w-full py-4 sm:py-5 px-6 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-lg sm:text-xl shadow-xl shadow-amber-500/30 transform active:scale-95 transition-all flex items-center justify-center gap-3 group"
          >
            <ShoppingBag className="w-6 h-6 fill-slate-950 group-hover:rotate-12 transition-transform" />
            <span>ORDER NOW — 50% OFF TODAY</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* 5. Secondary CTA Button */}
          <button
            onClick={onOrderClick}
            className="w-full py-3.5 px-6 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-base shadow-md transform active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>Claim Today's Discount</span>
          </button>

          {/* Trust Highlights */}
          <div className="flex items-center justify-center gap-4 text-xs font-semibold text-slate-600 pt-3">
            <span className="flex items-center gap-1">
              <Truck className="w-4 h-4 text-amber-600" /> Free Nationwide Delivery
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Pay Cash On Delivery
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

