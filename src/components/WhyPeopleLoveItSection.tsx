import React from 'react';
import { Star } from 'lucide-react';
import { WHY_PEOPLE_LOVE_IT_QUOTES } from '../data/landingData';
import { OrderCtaButton } from './OrderCtaButton';

interface WhyPeopleLoveItSectionProps {
  onOrderClick: () => void;
}

export const WhyPeopleLoveItSection: React.FC<WhyPeopleLoveItSectionProps> = ({ onOrderClick }) => {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#021d3a] text-white">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <div className="space-y-3 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-[#f8e71c] tracking-tight leading-tight">
            WHY NIGERIAN FAMILIES LOVE IT
          </h2>
          <p className="text-white/90 text-lg sm:text-2xl font-medium">
            No more burnt pots, gas waste, or rushed school runs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-center">
          {WHY_PEOPLE_LOVE_IT_QUOTES.map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#062b52] border border-white/15 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-center gap-1 text-[#f8e71c]">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#f8e71c] text-[#f8e71c]" />
                  ))}
                </div>

                <p className="text-white text-base font-medium leading-relaxed">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 text-xs text-white/80">
                <p className="font-bold text-[#f8e71c] text-sm">{item.author}</p>
                <p className="mt-0.5">
                  {item.role} · {item.location} · Verified Buyer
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
            variant="yellow"
          />
        </div>
      </div>
    </section>
  );
};
