import React from 'react';
import { MediaPlaceholder } from './MediaPlaceholder';
import { OrderCtaButton } from './OrderCtaButton';

interface GallerySectionProps {
  onOrderClick: () => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOrderClick }) => {
  const galleryItems = [
    { id: 'MW_STUDIO_ANGLE', desc: 'Sleek Brushed Stainless Steel Design' },
    { id: 'GALLERY_PRESS_BUTTON', desc: 'Illuminated Auto Shut-Off Power Switch' },
    { id: 'GALLERY_CLOSEUP', desc: 'Compact 6-Egg Tray & Chrome Controls' },
    { id: 'MW_COUNTER_TOAST', desc: 'Ready For Busy Family Breakfast Prep' },
    { id: 'MW_MEASURING_CUP', desc: 'Includes Precision Water Measuring Cup' },
    { id: 'MW_DISASSEMBLED', desc: '3 Detachable Parts — Rinse Clean Fast' },
    { id: 'MW_FLATLAY_KIT', desc: 'Complete 4-Piece Countertop Cooking Kit' },
    { id: 'MW_FRONT_PLUG', desc: 'Plug-And-Play 2-Pin Power Cord Included' },
    { id: 'GALLERY_STEAMING_LID', desc: 'Active Steam Cooking Through Clear Lid' },
    { id: 'GALLERY_SPECS', desc: 'Smart Heating Control & Overheat Protection' },
    { id: 'MW_SPECS_CARD', desc: 'One-Button Control · 1-Year Warranty' },
  ];

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#021d3a] text-white">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-[#f8e71c] tracking-tight leading-tight">
            CLOSER LOOK & REAL KITCHEN RESULTS
          </h2>
          <p className="text-lg sm:text-2xl text-white/90 font-medium max-w-2xl mx-auto">
            Built with food-grade stainless steel for effortless daily mornings.
          </p>
        </div>

        {/* 11 Unique Image Boxes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl overflow-hidden border-4 border-white bg-white shadow-2xl flex flex-col"
            >
              <div className="aspect-[4/3] w-full">
                <MediaPlaceholder
                  id={item.id}
                  aspectRatio="aspect-[4/3]"
                  className="w-full h-full rounded-none"
                  description={item.desc}
                />
              </div>
              <div className="px-4 py-3 bg-white text-[#021d3a] font-extrabold text-sm text-center">
                {item.desc}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4">
          <OrderCtaButton
            onClick={onOrderClick}
            label="Order Now!"
            sublabel="Save ₦10,000 – ₦40,000 Today"
            variant="yellow"
          />
        </div>
      </div>
    </section>
  );
};
