import React from 'react';
import { PRICING_PACKAGES } from '../data/landingData';
import { PricingPackage } from '../types';
import { Check, ArrowRight, ShoppingBag } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';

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
    <section id="pricing-section" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-amber-100 text-slate-900">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Section Headline */}
        <div className="space-y-3">
          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Select Your Package &{' '}
            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
              Save Up To ₦25,000
            </span>
          </h2>
          <p className="text-slate-700 text-lg sm:text-2xl max-w-2xl mx-auto font-semibold">
            100% Free Express Delivery Nationwide • Pay Cash / Transfer On Delivery
          </p>
        </div>

        {/* IMAGE 10 Package Showcase */}
        <div className="max-w-xs mx-auto rounded-3xl overflow-hidden border-2 border-amber-300 shadow-lg bg-slate-900 aspect-square">
          <MediaPlaceholder
            id="IMAGE 10"
            aspectRatio="aspect-square"
            className="w-full h-full object-cover"
            description="Automatic Electric Egg Cooker complete package summary"
          />
        </div>

        {/* 3 Package Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 text-left">
          {PRICING_PACKAGES.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;

            return (
              <div
                key={pkg.id}
                onClick={() => onSelectPackage(pkg)}
                className={`relative rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                  pkg.isPopular || isSelected
                    ? 'bg-gradient-to-b from-amber-500/10 via-white to-amber-50 border-2 border-amber-400 shadow-xl scale-102'
                    : 'bg-stone-50 border border-stone-200 hover:border-amber-300 shadow-md'
                }`}
              >
                {pkg.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[11px] font-black tracking-widest uppercase bg-amber-500 text-slate-950 shadow-sm">
                    {pkg.badge}
                  </div>
                )}

                <div className="space-y-4 pt-1">
                  <div>
                    <h3 className="text-xl font-black text-slate-900">{pkg.title}</h3>
                    <p className="text-xs text-slate-600">{pkg.subtitle}</p>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black font-mono text-amber-700">
                        ₦{pkg.offerPrice.toLocaleString()}
                      </span>
                      <span className="text-xs font-mono text-stone-400 line-through">
                        ₦{pkg.originalPrice.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-emerald-700 mt-0.5">
                      Save ₦{pkg.savingAmount.toLocaleString()}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs text-slate-700 pt-1">
                    {pkg.features.slice(0, 4).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPackage(pkg);
                      onOrderNowClick();
                    }}
                    className={`w-full py-3 rounded-full font-bold text-xs tracking-wide transition-all shadow-md flex items-center justify-center gap-1.5 ${
                      pkg.isPopular || isSelected
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-amber-500/20'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <span>SELECT PACKAGE</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="pt-4 max-w-sm mx-auto">
          <button
            onClick={onOrderNowClick}
            className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-lg shadow-xl shadow-amber-500/25 transform active:scale-95 transition-all flex items-center justify-center gap-2 group"
          >
            <ShoppingBag className="w-5 h-5 fill-slate-950" />
            <span>ORDER NOW — PAY ON DELIVERY</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

