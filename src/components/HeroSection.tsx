import React from 'react';
import { ShoppingBag, Star, ShieldCheck, Truck, CheckCircle2, AlertTriangle, ArrowRight, Flame, Zap } from 'lucide-react';
import { ContactSettings } from '../types';

interface HeroSectionProps {
  contact: ContactSettings;
  onOrderClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOrderClick }) => {
  return (
    <section className="relative overflow-hidden bg-white text-slate-900 pt-4 pb-8 px-4 sm:px-6 lg:px-8 border-b border-amber-100">
      {/* Background Decor Grid */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-4 relative z-10">
        {/* Trust Badge Bar */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider shadow-sm">
          <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
          <span>Over 14,800+ Smart Nigerian Homes Saved Money & Time This Month</span>
        </div>

        {/* H1 Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] text-slate-900">
          Every Nigerian Home Needs This{' '}
          <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
            Automatic Electric Egg Cooker
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl font-semibold leading-relaxed text-slate-700 max-w-4xl">
          Whether you're rushing to work, preparing children for school, or simply tired of burnt eggs, this cooker makes mornings easier.
        </p>

        {/* Key Bullet Benefits Checklist */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm font-semibold text-stone-800 pt-1">
          <div className="flex items-center gap-2.5 bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <span>One-Touch Automatic Steam Shutoff</span>
          </div>
          <div className="flex items-center gap-2.5 bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <span>Cooks up to 6 Eggs simultaneously</span>
          </div>
          <div className="flex items-center gap-2.5 bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <span>Soft, Medium & Hard Boiled Water Cup Markings</span>
          </div>
          <div className="flex items-center gap-2.5 bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <span>350W Eco Power (Runs on Generator / Solar Inverter)</span>
          </div>
        </div>

        {/* Price & Primary Call To Action */}
        <div className="p-5 sm:p-7 rounded-3xl bg-gradient-to-br from-amber-500/10 via-amber-100/40 to-orange-500/10 border-2 border-amber-400 shadow-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
                Special Direct Promo Price Today
              </p>
              <div className="flex items-baseline gap-3 mt-0.5">
                <span className="text-4xl sm:text-5xl font-black text-amber-700 font-mono">
                  ₦25,000
                </span>
                <span className="text-xl sm:text-2xl text-stone-400 line-through font-mono">
                  ₦30,000
                </span>
              </div>
            </div>

            <span className="px-4 py-2 rounded-xl bg-red-100 text-red-700 border border-red-300 text-xs font-bold uppercase tracking-wider shadow-sm">
              🔥 YOU SAVE ₦5,000 TODAY
            </span>
          </div>

          <div className="space-y-2.5">
            <button
              onClick={onOrderClick}
              className="w-full py-4.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black text-lg sm:text-2xl shadow-xl shadow-amber-500/20 transform active:scale-98 transition-all flex items-center justify-center gap-3 group"
            >
              <ShoppingBag className="w-6 h-6 fill-stone-950 group-hover:rotate-12 transition-transform" />
              <span>PLACE YOUR ORDER NOW - FREE DELIVERY</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-stone-600 pt-1">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-amber-600" /> Free Express Nationwide Delivery
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Pay Cash / Transfer On Delivery
              </span>
              <span className="flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" /> Only 17 Units Left at ₦25k
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
