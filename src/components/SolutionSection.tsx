import React from 'react';
import { Sparkles } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';

export const SolutionSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Add Water',
      desc: 'Use the included measuring cup to pour water based on desired firmness (soft, medium, or hard).',
      icon: '💧'
    },
    {
      num: '02',
      title: 'Place Eggs',
      desc: 'Arrange 1 to 6 eggs onto the durable food-grade stainless steel tray.',
      icon: '🥚'
    },
    {
      num: '03',
      title: 'Press Button',
      desc: 'Click the simple single power switch. High efficiency steam begins immediately.',
      icon: '🔘'
    },
    {
      num: '04',
      title: 'Walk Away',
      desc: 'Go dress your kids, iron clothes, or relax. Zero stove monitoring required!',
      icon: '🚶‍♂️'
    },
    {
      num: '05',
      title: 'Automatic Shutoff',
      desc: 'The smart sensor detects when steaming finishes and cuts off power automatically.',
      icon: '⚡'
    },
    {
      num: '06',
      title: 'Perfect Eggs Every Time',
      desc: 'Enjoy effortless, easy-to-peel, perfectly textured delicious eggs with zero hassle!',
      icon: '🌟'
    }
  ];

  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 bg-white border-b border-amber-100 text-slate-900">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Section Header */}
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-widest shadow-sm">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Introducing The Ultimate Solution</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            The{' '}
            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
              Automatic Electric Egg Cooker
            </span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Say goodbye to burnt pots, wasted gas, and ruined mornings. This compact power device cooks up to 6 eggs to perfection on autopilot.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Large Solution Product Image IMAGE 4 */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border-2 border-emerald-400 shadow-xl bg-white">
              <MediaPlaceholder
                id="IMAGE 4"
                aspectRatio="aspect-square"
                className="w-full h-full object-cover"
                description="The 6-Egg Automatic Electric Cooker unit ready for use"
              />
            </div>
          </div>

          {/* How It Works Steps Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {steps.map((step) => (
              <div
                key={step.num}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 transition-colors space-y-2 shadow-sm group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{step.icon}</span>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                    STEP {step.num}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
