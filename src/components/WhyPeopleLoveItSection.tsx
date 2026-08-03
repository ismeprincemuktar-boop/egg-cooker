import React from 'react';
import { Heart, Quote, Star, CheckCircle2 } from 'lucide-react';
import { WHY_PEOPLE_LOVE_IT_QUOTES } from '../data/landingData';

export const WhyPeopleLoveItSection: React.FC = () => {
  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 bg-white border-b border-amber-100 text-slate-900">
      <div className="max-w-7xl mx-auto space-y-4">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-800 text-xs font-bold uppercase tracking-widest shadow-sm">
            <Heart className="w-4 h-4 fill-red-500 text-red-500" />
            <span>Emotional Household Transformations</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Why People{' '}
            <span className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 bg-clip-text text-transparent">
              Absolutely Love It
            </span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base">
            Here is what Nigerian parents, professionals, and home chefs say about their morning transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_PEOPLE_LOVE_IT_QUOTES.map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-amber-400 shadow-sm flex flex-col justify-between space-y-4 relative overflow-hidden group"
            >
              <Quote className="absolute top-4 right-4 w-12 h-12 text-slate-100 pointer-events-none group-hover:text-amber-100 transition-colors" />

              <div className="space-y-3 relative z-10">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                <p className="text-slate-800 text-base italic font-medium leading-relaxed">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs relative z-10">
                <div>
                  <p className="font-bold text-slate-900 text-sm">{item.author}</p>
                  <p className="text-slate-500">{item.role} • {item.location}</p>
                </div>
                <span className="flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full text-[10px]">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Verified Customer
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
