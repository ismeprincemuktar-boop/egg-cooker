import React from 'react';
import { Flame, Clock, Frown, Sparkles, ArrowRight } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';

interface DailyStruggleSectionProps {
  onOrderClick: () => void;
}

export const DailyStruggleSection: React.FC<DailyStruggleSectionProps> = ({ onOrderClick }) => {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-amber-50/60 border-b border-amber-200/60 text-slate-900">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Section Headline */}
        <div className="space-y-3">
          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Tired of Morning Kitchen Chaos &{' '}
            <span className="bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 bg-clip-text text-transparent">
              Burnt Pots?
            </span>
          </h2>
          <p className="text-slate-700 text-lg sm:text-2xl max-w-2xl mx-auto font-semibold">
            Boiling eggs on a gas stove shouldn't require watching water like a guard duty.
          </p>
        </div>

        {/* 3 Image Visual Cards Grid: IMAGE 1, IMAGE 2, IMAGE 3 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {/* Card 1 */}
          <div className="p-5 rounded-3xl bg-white border border-amber-200/80 shadow-lg space-y-4 hover:shadow-xl transition-shadow">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200">
              <MediaPlaceholder
                id="IMAGE 1"
                aspectRatio="aspect-[4/3]"
                className="w-full h-full object-cover"
                description="Morning kitchen rush & stove anxiety"
              />
            </div>
            <div className="space-y-1 text-center">
              <h3 className="font-bold text-red-700 text-lg flex items-center justify-center gap-2">
                <Flame className="w-5 h-5 text-red-500" /> Burnt Pots & Gas Waste
              </h3>
              <p className="text-xs text-slate-600 font-medium">
                Forgetting gas on while dressing up scoffs pots black & wastes expensive gas.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-5 rounded-3xl bg-white border border-amber-200/80 shadow-lg space-y-4 hover:shadow-xl transition-shadow">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200">
              <MediaPlaceholder
                id="IMAGE 2"
                aspectRatio="aspect-[4/3]"
                className="w-full h-full object-cover"
                description="Standing over hot stove waiting"
              />
            </div>
            <div className="space-y-1 text-center">
              <h3 className="font-bold text-red-700 text-lg flex items-center justify-center gap-2">
                <Clock className="w-5 h-5 text-red-500" /> 15-Minute Stove Duty
              </h3>
              <p className="text-xs text-slate-600 font-medium">
                Standing over boiling water wasting morning time instead of getting ready.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="p-5 rounded-3xl bg-white border border-amber-200/80 shadow-lg space-y-4 hover:shadow-xl transition-shadow">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200">
              <MediaPlaceholder
                id="IMAGE 3"
                aspectRatio="aspect-[4/3]"
                className="w-full h-full object-cover"
                description="Cracked leaky eggs & stubborn shell peeling"
              />
            </div>
            <div className="space-y-1 text-center">
              <h3 className="font-bold text-red-700 text-lg flex items-center justify-center gap-2">
                <Frown className="w-5 h-5 text-red-500" /> Stubborn Shell Peeling
              </h3>
              <p className="text-xs text-slate-600 font-medium">
                Cracked egg foam mess in dirty water, tearing off egg white trying to peel.
              </p>
            </div>
          </div>
        </div>

        {/* Section CTA Button */}
        <div className="pt-4 max-w-sm mx-auto">
          <button
            onClick={onOrderClick}
            className="w-full py-4 px-6 rounded-full bg-slate-900 hover:bg-slate-800 text-amber-400 font-extrabold text-base sm:text-lg shadow-xl transform active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>MAKE MY MORNING EASIER</span>
            <ArrowRight className="w-5 h-5 text-amber-400" />
          </button>
        </div>
      </div>
    </section>
  );
};

