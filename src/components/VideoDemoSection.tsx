import React from 'react';
import { MediaPlaceholder } from './MediaPlaceholder';
import { OrderCtaButton } from './OrderCtaButton';

interface VideoDemoSectionProps {
  onOrderClick: () => void;
}

export const VideoDemoSection: React.FC<VideoDemoSectionProps> = ({ onOrderClick }) => {
  const steps = [
    {
      num: '1',
      imageId: 'GALLERY_BASE_RESERVOIR',
      title: 'Pour Water',
      desc: 'Add water to the non-stick stainless heating base using the included cup.',
    },
    {
      num: '2',
      imageId: 'GALLERY_PLACE_EGGS',
      title: 'Place 1–6 Eggs',
      desc: 'Arrange up to 6 eggs neatly on the fitted steam tray.',
    },
    {
      num: '3',
      imageId: 'MW_ONE_BUTTON',
      title: 'Press & Walk Away',
      desc: 'Cover with the clear lid, click start, and let auto shut-off finish.',
    },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white text-slate-900">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-[#021d3a] tracking-tight leading-tight">
            SEE IT IN ACTION — 3 SIMPLE STEPS
          </h2>
          <p className="text-lg sm:text-2xl text-slate-600 font-medium max-w-2xl mx-auto">
            Effortless breakfast prep anyone in the house can use.
          </p>
        </div>

        {/* VIDEO 2 Box */}
        <div className="max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-[#021d3a] bg-[#021d3a] aspect-[9/16] sm:aspect-square">
          <MediaPlaceholder
            id="VIDEO 2"
            type="video"
            aspectRatio="aspect-square"
            className="w-full h-full rounded-none"
            description="Step-by-step demonstration: Water, eggs, start button"
          />
        </div>

        {/* 3 Step Image Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div
              key={s.num}
              className="p-4 rounded-2xl bg-[#f4f7fb] border border-slate-200 shadow-sm space-y-4 text-center"
            >
              <div className="rounded-xl overflow-hidden aspect-[4/3] bg-white">
                <MediaPlaceholder
                  id={s.imageId}
                  aspectRatio="aspect-[4/3]"
                  className="w-full h-full rounded-none"
                  description={s.title}
                />
              </div>
              <div className="space-y-1.5 pb-2">
                <div className="w-9 h-9 mx-auto rounded-full bg-[#021d3a] text-[#f8e71c] font-black text-base flex items-center justify-center">
                  {s.num}
                </div>
                <h3 className="text-lg font-extrabold text-[#021d3a]">{s.title}</h3>
                <p className="text-sm text-slate-600 font-medium">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <OrderCtaButton
            onClick={onOrderClick}
            label="Order Now!"
            sublabel="Free Delivery · Payment on Delivery"
            variant="navy"
          />
        </div>
      </div>
    </section>
  );
};
