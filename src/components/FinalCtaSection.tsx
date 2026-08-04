import React from 'react';
import { ShoppingBag, ArrowRight, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';

interface FinalCtaSectionProps {
  onOrderClick: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOrderClick }) => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-amber-950 text-white relative overflow-hidden text-center">
      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        {/* Required Headline */}
        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight max-w-4xl mx-auto text-white">
          "You've Waited Long Enough.{' '}
          <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 bg-clip-text text-transparent">
            Make Your Mornings Stress-Free Today."
          </span>
        </h2>

        {/* Large Product Image (IMAGE 10) */}
        <div className="max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-400/40 bg-slate-900 aspect-square">
          <MediaPlaceholder
            id="IMAGE 10"
            aspectRatio="aspect-square"
            className="w-full h-full object-cover"
            description="Automatic Electric Egg Cooker complete set summary"
          />
        </div>

        {/* Primary CTA Button */}
        <div className="pt-2 space-y-4 max-w-sm mx-auto">
          <button
            onClick={onOrderClick}
            className="w-full py-5 rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-black text-xl shadow-2xl shadow-amber-500/40 transform active:scale-95 transition-all flex items-center justify-center gap-3 group"
          >
            <ShoppingBag className="w-6 h-6 fill-slate-950" />
            <span>CLAIM OFFER NOW — ₦25,000</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="flex items-center justify-center gap-6 text-xs text-amber-200/80 font-bold">
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-amber-400" /> Free Delivery
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Pay On Delivery
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

