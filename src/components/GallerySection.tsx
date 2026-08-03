import React from 'react';
import { Camera } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';

export const GallerySection: React.FC = () => {
  const galleryItems = [
    { id: 'IMAGE 5', desc: 'Sleek Stainless Steel Tray & Transparent Lid' },
    { id: 'IMAGE 6', desc: 'Precision Water Level Measuring Cup Included' },
    { id: 'IMAGE 7', desc: '6 Perfectly Boiled Eggs Ready to Serve' },
    { id: 'IMAGE 8', desc: 'Clean, Compact Design Fits Any Kitchen Counter' },
    { id: 'IMAGE 9', desc: 'Delicious Soft-Boiled Egg Yolk Consistency' },
    { id: 'IMAGE 10', desc: 'Effortless Shell Peeling in One Smooth Slide' },
  ];

  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 bg-white border-b border-amber-100 text-slate-900">
      <div className="max-w-7xl mx-auto space-y-4">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-widest shadow-sm">
            <Camera className="w-4 h-4 text-amber-600" />
            <span>Product Photo Showcase</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            High-Resolution{' '}
            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
              Image Gallery
            </span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base">
            Take a detailed look at the premium design, food-grade materials, and effortless results of our Automatic Electric Egg Cooker.
          </p>
        </div>

        {/* 6-Grid Responsive Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div key={item.id} className="space-y-2">
              <MediaPlaceholder
                id={item.id}
                aspectRatio="aspect-[4/3]"
                className="w-full object-cover shadow-md rounded-2xl border border-slate-200 hover:border-amber-400 transition-colors bg-white"
                description={item.desc}
              />
              <p className="text-xs text-slate-600 font-medium px-1 text-center">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
