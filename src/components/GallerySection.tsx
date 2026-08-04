import React from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';

interface GallerySectionProps {
  onOrderClick: () => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOrderClick }) => {
  const galleryItems = [
    { id: 'IMAGE 5', desc: 'Sleek Stainless Steel Tray & Transparent Lid' },
    { id: 'IMAGE 6', desc: 'Precision Water Level Measuring Cup Included' },
    { id: 'IMAGE 7', desc: '6 Perfectly Boiled Eggs Ready to Serve' },
    { id: 'IMAGE 8', desc: 'Clean, Compact Design Fits Any Kitchen Counter' },
    { id: 'IMAGE 9', desc: 'Delicious Soft-Boiled Egg Yolk Consistency' },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-amber-50/30 via-white to-stone-50 border-b border-amber-200/50 text-slate-900">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        {/* Section Headline */}
        <div className="space-y-3">
          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Built for everyday performance &{' '}
            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
              Easy Peeling
            </span>
          </h2>
          <p className="text-slate-700 text-lg sm:text-2xl max-w-2xl mx-auto font-semibold">
            Explore every detail of your new favorite kitchen appliance.
          </p>
        </div>

        {/* 5 Images Responsive Grid: IMAGE 5 to IMAGE 9 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-3xl bg-white border border-stone-200/80 shadow-md space-y-3 hover:shadow-lg transition-shadow"
            >
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-slate-900">
                <MediaPlaceholder
                  id={item.id}
                  aspectRatio="aspect-[4/3]"
                  className="w-full h-full object-cover"
                  description={item.desc}
                />
              </div>
              <p className="text-xs font-bold text-slate-700 text-center px-1">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="pt-4 max-w-sm mx-auto">
          <button
            onClick={onOrderClick}
            className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-lg shadow-xl shadow-amber-500/25 transform active:scale-95 transition-all flex items-center justify-center gap-2 group"
          >
            <ShoppingBag className="w-5 h-5 fill-slate-950" />
            <span>ORDER NOW — SAVE ₦14,000</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

