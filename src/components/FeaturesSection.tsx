import React from 'react';
import { FEATURES_DATA } from '../data/landingData';
import { Touchpad, Egg, PowerOff, Flame, Clock, Sparkles, Box, ShieldCheck } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';
import { OrderCtaButton } from './OrderCtaButton';

interface FeaturesSectionProps {
  onOrderClick: () => void;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ onOrderClick }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Touchpad':
        return <Touchpad className="w-6 h-6 text-[#021d3a]" />;
      case 'Egg':
        return <Egg className="w-6 h-6 text-[#021d3a]" />;
      case 'PowerOff':
        return <PowerOff className="w-6 h-6 text-[#021d3a]" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-[#021d3a]" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-[#021d3a]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#021d3a]" />;
      case 'Box':
        return <Box className="w-6 h-6 text-[#021d3a]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#021d3a]" />;
    }
  };

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white text-slate-900">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <div className="space-y-3 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-[#021d3a] tracking-tight leading-tight">
            ENGINEERED FOR SPEED, SAFETY & ZERO MESS
          </h2>
          <p className="text-slate-600 text-lg sm:text-2xl font-medium">
            Every detail built to save cooking gas and busy morning minutes.
          </p>
        </div>

        {/* Dual Featured Product Images Box */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          <div className="rounded-2xl overflow-hidden border-2 border-[#021d3a] shadow-lg bg-white">
            <MediaPlaceholder
              id="MW_LID_TRAY"
              aspectRatio="aspect-[4/3]"
              className="w-full rounded-none"
              description="Transparent lid to monitor eggs and detachable 6-egg tray for easy cleaning"
              caption="Transparent Lid & Detachable 6-Egg Tray"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border-2 border-[#021d3a] shadow-lg bg-white">
            <MediaPlaceholder
              id="MW_FEATURE_COLLAGE"
              aspectRatio="aspect-[4/3]"
              className="w-full rounded-none"
              description="Accurate timing, 6 eggs capacity, multi-functional egg cooker overview"
              caption="Accurate Timing · 6-Egg Capacity · Multi-Functional"
            />
          </div>
        </div>

        {/* 8 Clean Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-center">
          {FEATURES_DATA.map((feat, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-[#f4f7fb] border border-slate-200 space-y-3 hover:-translate-y-0.5 transition-transform"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-[#f8e71c] flex items-center justify-center shadow-xs">
                {getIcon(feat.iconName)}
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-extrabold text-[#021d3a]">
                  {feat.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                  {feat.benefit}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <OrderCtaButton
            onClick={onOrderClick}
            label="Order Now!"
            sublabel="Free Delivery · Payment on Delivery"
            variant="navy"
          />
        </div>
      </div>
    </section>
  );
};
