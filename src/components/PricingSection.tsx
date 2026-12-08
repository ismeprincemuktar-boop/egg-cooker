import React from 'react';
import { PRICING_PACKAGES } from '../data/landingData';
import { PricingPackage } from '../types';
import { Check } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';
import { OrderCtaButton } from './OrderCtaButton';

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
    <section id="pricing-section" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white text-slate-900">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-[#021d3a] tracking-tight leading-tight">
            CHOOSE YOUR PACKAGE & SAVE UP TO ₦40,000
          </h2>
          <p className="text-slate-600 text-lg sm:text-2xl max-w-2xl mx-auto font-medium">
            Free Express Delivery Nationwide · Pay Cash or Transfer on Delivery
          </p>
        </div>

        {/* Dual Package Visual Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          <div className="rounded-2xl overflow-hidden border-2 border-[#021d3a] shadow-lg bg-white">
            <MediaPlaceholder
              id="MW_RETAIL_COUNTER"
              aspectRatio="aspect-square"
              className="w-full rounded-none"
              description="Egg cooker, retail box, and free measuring cup on kitchen counter"
              caption="1 Unit Special Promo + Free Cup — ₦45,000"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border-2 border-[#021d3a] shadow-lg bg-white">
            <MediaPlaceholder
              id="MW_RETAIL_STUDIO"
              aspectRatio="aspect-square"
              className="w-full rounded-none"
              description="Factory-sealed 6-egg electric cooker retail box, unit, and measuring cup"
              caption="Factory-Sealed Box · Inspect Before Paying"
            />
          </div>
        </div>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 text-left">
          {PRICING_PACKAGES.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;
            const highlight = pkg.isPopular || isSelected;

            return (
              <div
                key={pkg.id}
                onClick={() => onSelectPackage(pkg)}
                className={`relative rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                  highlight
                    ? 'bg-[#021d3a] text-white border-4 border-[#f8e71c] shadow-2xl'
                    : 'bg-[#f4f7fb] text-slate-900 border border-slate-200 hover:border-[#021d3a]'
                }`}
              >
                <div className="space-y-4">
                  <div>
                    {pkg.badge && (
                      <p
                        className={`text-xs font-black uppercase tracking-widest mb-1 ${
                          highlight ? 'text-[#f8e71c]' : 'text-[#021d3a]'
                        }`}
                      >
                        {pkg.badge}
                      </p>
                    )}
                    <h3 className={`text-2xl font-black ${highlight ? 'text-white' : 'text-[#021d3a]'}`}>
                      {pkg.title}
                    </h3>
                    <p className={`text-xs mt-1 ${highlight ? 'text-white/80' : 'text-slate-600'}`}>
                      {pkg.subtitle}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`text-3xl sm:text-4xl font-black font-mono ${
                          highlight ? 'text-[#f8e71c]' : 'text-[#021d3a]'
                        }`}
                      >
                        ₦{pkg.offerPrice.toLocaleString()}
                      </span>
                      <span
                        className={`text-sm font-mono line-through ${
                          highlight ? 'text-white/50' : 'text-slate-400'
                        }`}
                      >
                        ₦{pkg.originalPrice.toLocaleString()}
                      </span>
                    </div>
                    <p className={`text-xs font-bold mt-1 ${highlight ? 'text-[#f8e71c]' : 'text-emerald-700'}`}>
                      You Save ₦{pkg.savingAmount.toLocaleString()}
                    </p>
                  </div>

                  <div className={`space-y-2 text-xs pt-2 ${highlight ? 'text-white/90' : 'text-slate-700'}`}>
                    {pkg.features.slice(0, 4).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <Check
                          className={`w-4 h-4 shrink-0 ${
                            highlight ? 'text-[#f8e71c]' : 'text-emerald-600'
                          }`}
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPackage(pkg);
                      onOrderNowClick();
                    }}
                    className={`w-full py-3.5 rounded-full font-black text-sm tracking-wide transition-all cursor-pointer ${
                      highlight
                        ? 'bg-[#f8e71c] hover:bg-[#fef08a] text-slate-950'
                        : 'bg-[#021d3a] hover:bg-[#062b52] text-[#f8e71c]'
                    }`}
                  >
                    Select {pkg.title}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-2">
          <OrderCtaButton
            onClick={onOrderNowClick}
            label="Order Now!"
            sublabel="Payment on Delivery"
            variant="navy"
          />
        </div>
      </div>
    </section>
  );
};
