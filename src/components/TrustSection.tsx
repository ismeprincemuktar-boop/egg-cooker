import React from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';
import { OrderCtaButton } from './OrderCtaButton';

interface TrustSectionProps {
  onOrderClick: () => void;
}

export const TrustSection: React.FC<TrustSectionProps> = ({ onOrderClick }) => {
  const reviews = [
    {
      author: 'Mrs. Funke O.',
      location: 'Ikeja, Lagos',
      comment: 'Morning school prep used to be chaotic with my 3 boys. Now I pop 6 eggs in and focus on dressing them up!',
      rating: 5,
    },
    {
      author: 'Engr. Emeka N.',
      location: 'Maitama, Abuja',
      comment: 'Delivered fast in 24 hours. Turns off automatically when done. No cracked shells in dirty water!',
      rating: 5,
    },
    {
      author: 'Dr. Fatima B.',
      location: 'Kano',
      comment: 'Very compact and saves gas! Power is low so my solar inverter runs it smoothly. Highly recommended.',
      rating: 5,
    },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f4f7fb] text-slate-900">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-[#021d3a] tracking-tight leading-tight">
            14,800+ HAPPY HOMES ACROSS NIGERIA
          </h2>
          <p className="text-slate-600 text-lg sm:text-2xl max-w-2xl mx-auto font-medium">
            Watch verified customer video reviews before you place your order.
          </p>
        </div>

        {/* 3 Customer Video Boxes: VIDEO 3, VIDEO 4, VIDEO 5 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-[#021d3a] bg-[#021d3a] aspect-[9/16] min-h-[380px]">
            <MediaPlaceholder
              id="VIDEO 3"
              type="video"
              aspectRatio="aspect-square"
              className="w-full h-full rounded-none"
              description="Customer unboxing & live morning review"
            />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-[#021d3a] bg-[#021d3a] aspect-[9/16] min-h-[380px]">
            <MediaPlaceholder
              id="VIDEO 4"
              type="video"
              aspectRatio="aspect-square"
              className="w-full h-full rounded-none"
              description="Morning breakfast demonstration by parent"
            />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-[#021d3a] bg-[#021d3a] aspect-[9/16] min-h-[380px]">
            <MediaPlaceholder
              id="VIDEO 5"
              type="video"
              aspectRatio="aspect-square"
              className="w-full h-full rounded-none"
              description="Fast 8-minute egg boiling results"
            />
          </div>
        </div>

        {/* 3 Written Review Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-center">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3"
            >
              <div className="flex justify-center gap-1 text-amber-500">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500" />
                ))}
              </div>
              <p className="text-sm text-slate-700 font-medium leading-relaxed">
                "{rev.comment}"
              </p>
              <div className="pt-2 border-t border-slate-100">
                <h3 className="font-bold text-[#021d3a] text-sm">{rev.author}</h3>
                <p className="text-xs text-slate-500 flex items-center justify-center gap-1 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{rev.location} · Verified Buyer</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <OrderCtaButton
            onClick={onOrderClick}
            label="Order Now!"
            sublabel="Free Delivery · Pay On Delivery Nationwide"
            variant="navy"
          />
        </div>
      </div>
    </section>
  );
};
