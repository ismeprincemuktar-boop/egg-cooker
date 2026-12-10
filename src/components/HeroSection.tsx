import React from 'react';
import { ShieldCheck, Truck } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';
import { OrderCtaButton } from './OrderCtaButton';

interface HeroSectionProps {
  onOrderClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOrderClick }) => {
  return (
    <section className="relative overflow-hidden bg-[#021d3a] text-white pt-10 pb-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
        {/* Top Intro Eyebrow matching reference */}
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-white/90">
          COOK FASTER · SAVE GAS · ZERO KITCHEN STRESS
        </p>

        {/* Bold Yellow Uppercase Multi-Angle Hook Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.08] text-[#f8e71c]">
          PERFECT EGGS WITH ONE BUTTON — SAVE GAS, SAVE TIME &amp; NEVER BURN A POT AGAIN!
        </h1>

        {/* Clean Crisp White Subheading */}
        <p className="text-lg sm:text-2xl font-medium text-white tracking-tight max-w-2xl mx-auto">
          Steam up to 6 soft, medium, or hard-boiled eggs in 8 minutes — easy-peel shells &amp; automatic shut-off.
        </p>

        {/* Primary Large Image Box (HERO PHOTO 1) */}
        <div className="pt-2 max-w-xl mx-auto">
          <div className="rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-white">
            <MediaPlaceholder
              id="HERO PHOTO 1"
              aspectRatio="aspect-square"
              className="w-full rounded-none"
              description="Automatic Electric Egg Cooker 6-egg capacity on retail packaging box"
            />
          </div>
        </div>

        {/* Primary Double-Line Pill CTA Button */}
        <div className="pt-2">
          <OrderCtaButton
            onClick={onOrderClick}
            label="Order Now!"
            sublabel="Free Delivery · Payment on Delivery"
            variant="yellow"
          />
        </div>

        {/* Bold Yellow Secondary Statement Headline */}
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase tracking-wide leading-snug text-[#f8e71c] pt-2 max-w-2xl mx-auto">
          EVERY MORNING MATTERS. SAVE TIME & GAS WITH ZERO KITCHEN STRESS
        </h2>

        {/* Extra Dual Image Boxes Row (HERO PHOTO 2 & HERO PHOTO 3) */}
        <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto pt-1">
          <div className="rounded-2xl overflow-hidden border-3 border-white/90 shadow-xl bg-white">
            <MediaPlaceholder
              id="HERO PHOTO 2"
              aspectRatio="aspect-square"
              className="w-full rounded-none"
              description="Automatic Electric Egg Cooker detail view"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border-3 border-white/90 shadow-xl bg-white">
            <MediaPlaceholder
              id="HERO PHOTO 3"
              aspectRatio="aspect-square"
              className="w-full rounded-none"
              description="Automatic Electric Egg Cooker showcase"
            />
          </div>
        </div>

        {/* Clean Unboxed Trust Metadata */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-white/85 pt-2">
          <span className="flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-[#f8e71c]" /> Free Nationwide Delivery
          </span>
          <span aria-hidden="true" className="text-white/40">·</span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#f8e71c]" /> Pay Cash or Transfer on Delivery
          </span>
        </div>
      </div>
    </section>
  );
};
