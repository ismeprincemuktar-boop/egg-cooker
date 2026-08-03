import React from 'react';
import { FEATURES_DATA } from '../data/landingData';
import { Touchpad, Egg, PowerOff, Flame, Clock, Sparkles, Box, ShieldCheck, Check } from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Touchpad': return <Touchpad className="w-6 h-6 text-amber-600" />;
      case 'Egg': return <Egg className="w-6 h-6 text-amber-600" />;
      case 'PowerOff': return <PowerOff className="w-6 h-6 text-amber-600" />;
      case 'Flame': return <Flame className="w-6 h-6 text-amber-600" />;
      case 'Clock': return <Clock className="w-6 h-6 text-amber-600" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-amber-600" />;
      case 'Box': return <Box className="w-6 h-6 text-amber-600" />;
      default: return <ShieldCheck className="w-6 h-6 text-amber-600" />;
    }
  };

  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 bg-white border-b border-amber-100 text-slate-900">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Section Header */}
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-widest shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Premium Engineering & Benefits</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Designed To Make Your Life{' '}
            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
              Effortless
            </span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Every feature of our Automatic Electric Egg Cooker is engineered with your convenience, speed, and safety in mind.
          </p>
        </div>

        {/* Feature Icon Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES_DATA.map((feat, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-amber-400 shadow-sm transition-all hover:-translate-y-1 space-y-4 relative overflow-hidden group"
            >
              {feat.badge && (
                <span className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-[10px] font-bold uppercase tracking-wider">
                  {feat.badge}
                </span>
              )}

              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                {getIcon(feat.iconName)}
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  {feat.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  <strong className="text-amber-800 font-bold">Benefit: </strong>
                  {feat.benefit}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
