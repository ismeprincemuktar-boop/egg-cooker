import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';

interface VideoDemoSectionProps {
  onOrderClick: () => void;
}

export const VideoDemoSection: React.FC<VideoDemoSectionProps> = ({ onOrderClick }) => {
  const steps = [
    { num: '1', title: 'Pour Water', desc: 'Fill to desired boil line using included cup.' },
    { num: '2', title: 'Place Eggs', desc: 'Arrange 1 to 6 eggs in the stainless tray.' },
    { num: '3', title: 'Press Start', desc: 'Click switch & walk away. Powers off when done!' },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-stone-50 border-b border-amber-200/50 text-slate-900">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Section Headline */}
        <div className="space-y-3">
          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            See It In Action —{' '}
            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
              3 Simple Steps
            </span>
          </h2>
          <p className="text-slate-700 text-lg sm:text-2xl max-w-2xl mx-auto font-semibold">
            Watch how effortlessly breakfast preps become when technology takes over.
          </p>
        </div>

        {/* Video Placeholder VIDEO 2 */}
        <div className="max-w-md mx-auto rounded-3xl overflow-hidden shadow-xl border-4 border-amber-300 bg-slate-900 aspect-[9/16] sm:aspect-square">
          <MediaPlaceholder
            id="VIDEO 2"
            type="video"
            aspectRatio="aspect-square"
            className="w-full h-full"
            description="Step-by-step demonstration: Water, eggs, start button"
          />
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white border border-stone-200 shadow-sm text-center space-y-2 hover:shadow-md transition-shadow"
            >
              <div className="w-9 h-9 mx-auto rounded-full bg-amber-500 text-slate-950 font-black text-sm flex items-center justify-center shadow-xs">
                {s.num}
              </div>
              <h3 className="text-base font-bold text-slate-900">{s.title}</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="pt-2 max-w-sm mx-auto">
          <button
            onClick={onOrderClick}
            className="w-full py-4 px-6 rounded-full bg-slate-900 hover:bg-slate-800 text-amber-400 font-black text-lg shadow-xl transform active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>GET MINE TODAY</span>
            <ArrowRight className="w-5 h-5 text-amber-400" />
          </button>
        </div>
      </div>
    </section>
  );
};

