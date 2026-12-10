import React from 'react';
import { Truck, ShieldCheck } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';
import { OrderCtaButton } from './OrderCtaButton';

interface FinalCtaSectionProps {
  onOrderClick: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOrderClick }) => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#021d3a] text-white text-center">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-tight max-w-3xl mx-auto text-[#f8e71c]">
            MAKE YOUR MORNINGS STRESS-FREE STARTING TODAY
          </h2>
          <p className="text-lg sm:text-2xl text-white/90 font-medium max-w-2xl mx-auto">
            Click below to place your order with Free Nationwide Delivery.
          </p>
        </div>

        {/* Dual Closing Showcase Image Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          <div className="rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-white">
            <MediaPlaceholder
              id="MW_BOX_DIAGRAM"
              aspectRatio="aspect-square"
              className="w-full rounded-none"
              description="Automatic Electric Egg Cooker with Rapid Cook Time & Auto Shut-Off box"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-white">
            <MediaPlaceholder
              id="GALLERY_ONETOUCH"
              aspectRatio="aspect-square"
              className="w-full rounded-none"
              description="One-touch Automatic Electric Egg Cooker 6-egg capacity on kitchen counter"
            />
          </div>
        </div>

        <div className="pt-2 space-y-4">
          <OrderCtaButton
            onClick={onOrderClick}
            label="Order Now — ₦45,000"
            sublabel="Free Delivery · Payment on Delivery"
            variant="yellow"
          />

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-white/85 font-semibold">
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#f8e71c]" /> Free Nationwide Delivery
            </span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#f8e71c]" /> Inspect Before Paying
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
