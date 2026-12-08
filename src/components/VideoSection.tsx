import React from 'react';
import { MediaPlaceholder } from './MediaPlaceholder';
import { OrderCtaButton } from './OrderCtaButton';

interface VideoSectionProps {
  onOrderClick: () => void;
}

export const VideoSection: React.FC<VideoSectionProps> = ({ onOrderClick }) => {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white text-slate-900">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#021d3a] leading-tight">
          WATCH IT BOIL 6 EGGS ON AUTOPILOT
        </h2>

        <p className="text-lg sm:text-2xl text-slate-600 font-medium max-w-2xl mx-auto">
          No standing over hot gas. Press start and finish dressing for work.
        </p>

        {/* Primary Video Box: VIDEO 1 */}
        <div className="max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-[#021d3a] bg-[#021d3a] aspect-[9/16] sm:aspect-square">
          <MediaPlaceholder
            id="VIDEO 1"
            type="video"
            aspectRatio="aspect-square"
            className="w-full h-full rounded-none"
            description="See how fast & easy morning egg boiling is"
          />
        </div>

        {/* Two Large Visual Result Image Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto pt-2">
          <div className="rounded-2xl overflow-hidden border-2 border-slate-200 shadow-lg bg-white">
            <MediaPlaceholder
              id="IMAGE 12"
              aspectRatio="aspect-[4/3]"
              className="w-full rounded-none"
              description="Creamy soft-boiled eggs with rich golden yolk"
              caption="Soft, Medium or Hard Boiled"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border-2 border-slate-200 shadow-lg bg-white">
            <MediaPlaceholder
              id="IMAGE 13"
              aspectRatio="aspect-[4/3]"
              className="w-full rounded-none"
              description="Shells peel off cleanly in one smooth slide"
              caption="Effortless 5-Second Peeling"
            />
          </div>
        </div>

        <div className="pt-2">
          <OrderCtaButton
            onClick={onOrderClick}
            label="Order Now!"
            sublabel="Free Express Delivery"
            variant="navy"
          />
        </div>
      </div>
    </section>
  );
};
