import React from 'react';
import { Sparkles, CheckCircle2, Zap, ArrowRight, ShieldCheck, Flame } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';

interface SolutionSectionProps {
  onOrderClick: () => void;
}

export const SolutionSection: React.FC<SolutionSectionProps> = ({ onOrderClick }) => {
  const highlights = [
    { title: 'One-Touch Operation', desc: 'No complex settings. Press one button & walk away.', icon: Sparkles },
    { title: 'Cooks 6 Eggs at Once', desc: 'Preps breakfast for the whole family in 8 mins.', icon: CheckCircle2 },
    { title: 'Automatic Shut-off', desc: 'Smart steam sensor turns off when eggs are ready.', icon: Zap },
    { title: 'Runs on Generator & Solar', desc: 'Uses only 350W low power energy.', icon: Flame },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-amber-100 text-slate-900">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Section Headline */}
        <div className="space-y-3">
          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Meet The{' '}
            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
              Automatic Electric Egg Cooker
            </span>
          </h2>
          <p className="text-slate-700 text-lg sm:text-2xl max-w-2xl mx-auto font-semibold">
            Steams up to 6 eggs to perfection on complete autopilot while you dress for work.
          </p>
        </div>

        {/* Large Image Showcase IMAGE 4 */}
        <div className="max-w-md mx-auto rounded-3xl overflow-hidden border-2 border-amber-300 shadow-xl bg-slate-900 aspect-square">
          <MediaPlaceholder
            id="IMAGE 4"
            aspectRatio="aspect-square"
            className="w-full h-full object-cover"
            description="The 6-Egg Automatic Electric Cooker unit ready for use"
          />
        </div>

        {/* 4 Feature Benefit Chips */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto text-left">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/80 shadow-sm flex items-start gap-3.5 hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-300 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{item.title}</h3>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed mt-0.5">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="pt-2 max-w-sm mx-auto">
          <button
            onClick={onOrderClick}
            className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-lg shadow-xl shadow-amber-500/25 transform active:scale-95 transition-all flex items-center justify-center gap-2 group"
          >
            <ShieldCheck className="w-5 h-5 fill-slate-950" />
            <span>YES! I WANT THIS</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

