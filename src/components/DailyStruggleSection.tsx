import React from 'react';
import { Flame, Clock, Frown } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';
import { OrderCtaButton } from './OrderCtaButton';

interface DailyStruggleSectionProps {
  onOrderClick: () => void;
}

export const DailyStruggleSection: React.FC<DailyStruggleSectionProps> = ({ onOrderClick }) => {
  const struggles = [
    {
      id: 'IMAGE 2',
      title: 'Burnt Pots & Wasted Gas',
      desc: 'Forget a pot for 5 minutes and you scrub burnt aluminum while wasting costly gas.',
      icon: Flame,
    },
    {
      id: 'IMAGE 3',
      title: '15-Minute Stove Duty',
      desc: 'Wasting precious morning minutes watching water instead of getting ready.',
      icon: Clock,
    },
    {
      id: 'IMAGE 4',
      title: 'Cracked & Stubborn Shells',
      desc: 'Egg whites spilling in water and shells tearing half the egg off.',
      icon: Frown,
    },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f4f7fb] text-slate-900">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-[#021d3a] tracking-tight leading-tight">
            TIRED OF MORNING KITCHEN CHAOS & BURNT POTS?
          </h2>
          <p className="text-lg sm:text-2xl text-slate-600 font-medium max-w-2xl mx-auto">
            Boiling eggs on a gas stove shouldn't feel like full-time guard duty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {struggles.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-white border border-slate-200 shadow-md space-y-4 hover:-translate-y-0.5 transition-transform"
              >
                <div className="rounded-xl overflow-hidden aspect-[4/3] bg-slate-100">
                  <MediaPlaceholder
                    id={item.id}
                    aspectRatio="aspect-[4/3]"
                    className="w-full h-full rounded-none"
                    description={item.title}
                  />
                </div>
                <div className="space-y-1.5 pb-2 px-1">
                  <h3 className="font-extrabold text-[#021d3a] text-lg flex items-center justify-center gap-2">
                    <Icon className="w-5 h-5 text-red-600 shrink-0" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-2">
          <OrderCtaButton
            onClick={onOrderClick}
            label="Make My Morning Easier"
            sublabel="Free Delivery · Payment on Delivery"
            variant="navy"
          />
        </div>
      </div>
    </section>
  );
};
