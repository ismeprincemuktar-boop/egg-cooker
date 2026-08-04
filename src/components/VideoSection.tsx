import React from 'react';
import { Sparkles } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';

export const VideoSection: React.FC = () => {
  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 bg-white border-b border-amber-100 text-slate-900">
      <div className="max-w-4xl mx-auto text-center space-y-3">
        {/* Section Headline */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-tight">
          "See Why Thousands Of Busy Families Are Switching To{' '}
          <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
            Automatic Egg Cookers
          </span>."
        </h2>

        <p className="text-slate-700 text-lg sm:text-2xl max-w-3xl mx-auto font-semibold">
          Watch how this single 8-minute steam cooker completely removes morning breakfast stress for parents, professionals, and students across Nigeria.
        </p>

        {/* Video Players Grid for VIDEO 1 & VIDEO 2 */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-300 bg-slate-900 aspect-[9/16] min-h-[480px]">
            <MediaPlaceholder
              id="VIDEO 1"
              type="video"
              aspectRatio="aspect-square"
              className="w-full h-full"
              description="Demonstration Video: See how simple & fast it is"
            />
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-300 bg-slate-900 aspect-[9/16] min-h-[480px]">
            <MediaPlaceholder
              id="VIDEO 2"
              type="video"
              aspectRatio="aspect-square"
              className="w-full h-full"
              description="Demonstration Video: Unboxing and steam cooking in action"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
