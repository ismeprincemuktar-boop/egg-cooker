import React from 'react';
import { PRICING_PACKAGES } from '../data/landingData';
import { PricingPackage } from '../types';
import { Check, Tag, Zap, AlertTriangle } from 'lucide-react';

interface PricingSectionProps {
  selectedPackageId: string;
  onSelectPackage: (pkg: PricingPackage) => void;
  onOrderNowClick: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  selectedPackageId,
  onSelectPackage,
  onOrderNowClick,
}) => {
  return (
    <section id="pricing-section" className="py-6 px-4 sm:px-6 lg:px-8 bg-white border-b border-amber-100 text-slate-900 relative">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* SECTION 10: Promo Price Banner & Urgency Header */}
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-widest shadow-sm">
            <Tag className="w-4 h-4 text-amber-600" />
            <span>SPECIAL PROMOTIONAL OFFER</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Choose Your Package Below &{' '}
            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
              Save Up To 40%
            </span>
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-3 text-lg sm:text-2xl font-black font-mono">
            <span className="text-slate-400 line-through">Original Price: ₦30,000</span>
            <span className="text-amber-700 text-3xl sm:text-4xl">Offer Price: ₦25,000</span>
            <span className="px-3 py-1 rounded-xl bg-red-100 text-red-700 border border-red-300 text-xs uppercase font-sans font-bold shadow-sm">
              Save ₦5,000 Today
            </span>
          </div>

          <p className="text-red-700 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 bg-red-50 border border-red-200 p-3.5 rounded-2xl max-w-xl mx-auto shadow-sm">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 text-red-600" />
            ⚠️ Warning: This promotional price & free delivery offer may end at any time without prior notice!
          </p>
        </div>

        {/* SECTION 11: 3 PRICING CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4">
          {PRICING_PACKAGES.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;

            return (
              <div
                key={pkg.id}
                onClick={() => onSelectPackage(pkg)}
                className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                  pkg.isPopular || isSelected
                    ? 'bg-gradient-to-b from-amber-500/10 via-white to-amber-50 border-2 border-amber-400 shadow-xl scale-102 lg:-translate-y-2'
                    : 'bg-stone-50 border border-stone-200 hover:border-amber-300 shadow-md'
                }`}
              >
                {/* Ribbon */}
                {pkg.badge && (
                  <div
                    className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase shadow-md ${
                      pkg.isPopular
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950'
                        : 'bg-stone-800 text-amber-300 border border-amber-500/40'
                    }`}
                  >
                    {pkg.badge}
                  </div>
                )}

                <div className="space-y-6 pt-2">
                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-2xl font-black text-stone-950">{pkg.title}</h3>
                    <p className="text-xs text-stone-600 mt-1">{pkg.subtitle}</p>
                  </div>

                  {/* Pricing numbers */}
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-black font-mono text-amber-700">
                        ₦{pkg.offerPrice.toLocaleString()}
                      </span>
                      <span className="text-sm font-mono text-stone-400 line-through">
                        ₦{pkg.originalPrice.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-emerald-700">
                      You Save ₦{pkg.savingAmount.toLocaleString()} ({pkg.perUnitText})
                    </p>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-2.5 pt-2 text-xs sm:text-sm text-stone-700">
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Button */}
                <div className="pt-8">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPackage(pkg);
                      onOrderNowClick();
                    }}
                    className={`w-full py-4 rounded-2xl font-black text-sm tracking-wide transition-all shadow-md flex items-center justify-center gap-2 ${
                      pkg.isPopular || isSelected
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 shadow-amber-500/20'
                        : 'bg-stone-900 hover:bg-stone-800 text-white'
                    }`}
                  >
                    <Zap className="w-4 h-4 fill-current" />
                    <span>SELECT PACKAGE — ₦{pkg.offerPrice.toLocaleString()}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
