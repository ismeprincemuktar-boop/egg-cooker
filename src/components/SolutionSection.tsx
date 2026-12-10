import React from 'react';
import { Sparkles, CheckCircle2, Zap, Flame } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';
import { OrderCtaButton } from './OrderCtaButton';

interface SolutionSectionProps {
  onOrderClick: () => void;
}

export const SolutionSection: React.FC<SolutionSectionProps> = ({ onOrderClick }) => {
  const highlights = [
    { title: 'One-Touch Operation', desc: 'Press one button and walk away.', icon: Sparkles },
    { title: 'Cooks 6 Eggs At Once', desc: 'Breakfast ready for the whole family.', icon: CheckCircle2 },
    { title: 'Auto Shut-Off Sensor', desc: 'Powers down automatically when ready.', icon: Zap },
    { title: '350W Eco Power', desc: 'Runs smoothly on generator or inverter.', icon: Flame },
  ];

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#021d3a] text-white">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-tight text-[#f8e71c]">
            MEET YOUR NEW MORNING SUPERPOWER
          </h2>
          <p className="text-lg sm:text-2xl text-white/90 font-medium max-w-2xl mx-auto">
            Steams 6 eggs to perfection while you dress your kids or check emails.
          </p>
        </div>

        {/* Dual Large Product Image Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          <div className="rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-white">
            <MediaPlaceholder
              id="MW_COOK_6_EGGS"
              aspectRatio="aspect-square"
              className="w-full rounded-none"
              description="Cook up to 6 eggs at once on a single-layer breakfast tray"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-white">
            <MediaPlaceholder
              id="MW_STEAMING_COUNTER"
              aspectRatio="aspect-square"
              className="w-full rounded-none"
              description="Steaming 6 fresh eggs cleanly inside clear dome lid on kitchen counter"
            />
          </div>
        </div>

        {/* 4 Clean Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto text-left">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#062b52] border border-white/15 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#f8e71c] flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-[#021d3a]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#f8e71c] text-lg">{item.title}</h3>
                  <p className="text-sm text-white/85 font-medium mt-0.5">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-2">
          <OrderCtaButton
            onClick={onOrderClick}
            label="Order Now!"
            sublabel="Free Delivery · Payment on Delivery"
            variant="yellow"
          />
        </div>
      </div>
    </section>
  );
};
