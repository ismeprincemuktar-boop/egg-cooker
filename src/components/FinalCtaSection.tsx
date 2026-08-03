import React from 'react';
import { ShoppingBag, ArrowRight, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';

interface FinalCtaSectionProps {
  onOrderClick: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOrderClick }) => {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white border-b border-amber-100 text-slate-900 relative overflow-hidden">
      <div className="max-w-5xl mx-auto text-center space-y-4 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-widest animate-pulse shadow-sm">
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>FINAL CHANCE TO SAVE ₦5,000 TODAY</span>
        </div>

        {/* Required Headline */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-tight max-w-4xl mx-auto">
          "You've Already Waited Long Enough. <br />
          <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
            Make Your Mornings Easier Starting Today."
          </span>
        </h2>

        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
          Join thousands of Nigerian families who enjoy peaceful, effortless mornings with perfectly cooked soft, medium, or hard boiled eggs every single day.
        </p>

        {/* Large Product Image (IMAGE 10) */}
        <div className="max-w-xl mx-auto rounded-3xl overflow-hidden shadow-xl border-2 border-amber-300 bg-white">
          <MediaPlaceholder
            id="IMAGE 10"
            aspectRatio="aspect-square"
            className="w-full h-full object-cover"
            description="Automatic Electric Egg Cooker package summary"
          />
        </div>

        {/* Primary CTA Button */}
        <div className="pt-4 space-y-4 max-w-md mx-auto">
          <button
            onClick={onOrderClick}
            className="w-full py-5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black text-xl shadow-xl shadow-amber-500/20 transform active:scale-95 transition-all flex items-center justify-center gap-3 group"
          >
            <ShoppingBag className="w-6 h-6 fill-stone-950 group-hover:rotate-12 transition-transform" />
            <span>ORDER NOW — ₦25,000</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="flex items-center justify-center gap-6 text-xs text-stone-600 font-semibold">
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-amber-600" /> Free Nationwide Delivery
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Pay On Delivery
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
