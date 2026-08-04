import React from 'react';
import { Star, ShieldCheck, CheckCircle, ArrowRight } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';

interface TrustSectionProps {
  onOrderClick: () => void;
}

export const TrustSection: React.FC<TrustSectionProps> = ({ onOrderClick }) => {
  const reviews = [
    {
      author: 'Mrs. Funke O.',
      location: 'Lagos',
      comment: 'Morning school prep used to be chaotic with my 3 boys. Now I pop 6 eggs in and focus on dressing them up!',
      rating: 5,
    },
    {
      author: 'Engr. Emeka N.',
      location: 'Abuja',
      comment: 'Delivered fast in 24 hours. Turns off automatically when done. No cracked shells in dirty water!',
      rating: 5,
    },
    {
      author: 'Dr. Fatima B.',
      location: 'Kano',
      comment: 'Very compact and saves gas! Power is low so my inverter runs it smoothly. Highly recommended.',
      rating: 5,
    },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-amber-200/50 text-slate-900">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Section Headline */}
        <div className="space-y-3">
          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Over 14,800+ Happy Families{' '}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-600 bg-clip-text text-transparent">
              Can't Be Wrong
            </span>
          </h2>
          <p className="text-slate-700 text-lg sm:text-2xl max-w-2xl mx-auto font-semibold">
            Real customer video reviews & verified feedback from parents across Nigeria.
          </p>
        </div>

        {/* Video Testimonial Placeholder VIDEO 3 */}
        <div className="max-w-md mx-auto rounded-3xl overflow-hidden shadow-xl border-4 border-amber-300 bg-slate-900 aspect-[9/16] sm:aspect-square">
          <MediaPlaceholder
            id="VIDEO 3"
            type="video"
            aspectRatio="aspect-square"
            className="w-full h-full"
            description="Customer unboxing & live morning review"
          />
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{rev.author}</h3>
                  <p className="text-[11px] text-slate-500">{rev.location}</p>
                </div>
                <div className="flex gap-0.5 text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-slate-600 font-medium leading-relaxed italic">
                "{rev.comment}"
              </p>
              <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 pt-1">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Verified Buyer
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="pt-2 max-w-sm mx-auto">
          <button
            onClick={onOrderClick}
            className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-lg shadow-xl shadow-amber-500/25 transform active:scale-95 transition-all flex items-center justify-center gap-2 group"
          >
            <ShieldCheck className="w-5 h-5 fill-slate-950" />
            <span>YES! I WANT THIS TODAY</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

