import React from 'react';
import { AlertOctagon, Flame, Clock, Frown, XCircle } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';

export const DailyStruggleSection: React.FC = () => {
  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 bg-white border-b border-amber-100 text-slate-900">
      <div className="max-w-6xl mx-auto space-y-4">
        {/* Section Header */}
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-800 text-xs font-bold uppercase tracking-widest shadow-sm">
            <AlertOctagon className="w-4 h-4 text-red-600" />
            <span>The Daily Morning Struggle</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Does This Frustrating{' '}
            <span className="bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 bg-clip-text text-transparent">
              Morning Nightmare
            </span>{' '}
            Sound Familiar?
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Mornings in most Nigerian households should be peaceful. But instead, they turn into a high-stress race against the clock.
          </p>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Story Narrative */}
          <div className="lg:col-span-7 space-y-6 text-stone-700">
            <div className="p-6 rounded-3xl bg-white border border-red-200 shadow-md space-y-4">
              <h3 className="text-xl font-bold text-red-700 flex items-center gap-2">
                <Frown className="w-6 h-6 text-red-600" />
                The 6:30 AM Morning Chaos
              </h3>
              <p className="text-sm sm:text-base leading-relaxed">
                Alarm rings. You rush out of bed. Children are trying to get dressed for school, school bags are missing, uniform irons are plugged in, and you put eggs on the gas stove to boil.
              </p>
              <p className="text-sm sm:text-base leading-relaxed">
                You turn around for just 5 minutes to iron a school shirt — and suddenly you smell <strong className="text-amber-700">smoke</strong>.
              </p>
            </div>

            {/* Pain Points List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2 shadow-sm">
                <div className="flex items-center gap-2 text-red-700 font-bold text-sm">
                  <Flame className="w-4 h-4 text-red-600" /> Burnt Pots & Wasted Gas
                </div>
                <p className="text-xs text-stone-600">
                  Boiling water evaporates away, scorching expensive aluminum pots black and burning through costly cooking gas cylinder refills.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2 shadow-sm">
                <div className="flex items-center gap-2 text-red-700 font-bold text-sm">
                  <Clock className="w-4 h-4 text-red-600" /> Standing By Stove Waiting
                </div>
                <p className="text-xs text-stone-600">
                  Wasting 15 to 20 precious morning minutes standing anxiously over the stove watching water boil when you should be getting ready.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2 shadow-sm">
                <div className="flex items-center gap-2 text-red-700 font-bold text-sm">
                  <XCircle className="w-4 h-4 text-red-600" /> Cracked Eggs & Hard Shells
                </div>
                <p className="text-xs text-stone-600">
                  Eggs cracking open in boiling water, white egg foam spilling everywhere, and shells sticking so hard you lose half the egg white peeling them.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2 shadow-sm">
                <div className="flex items-center gap-2 text-red-700 font-bold text-sm">
                  <Frown className="w-4 h-4 text-red-600" /> Stressed & Late Every Day
                </div>
                <p className="text-xs text-stone-600">
                  Parents arriving at work exhausted, children leaving for school late without proper nutritious protein breakfast.
                </p>
              </div>
            </div>
          </div>

          {/* Image Placeholder IMAGE 3 */}
          <div className="lg:col-span-5">
            <MediaPlaceholder
              id="IMAGE 3"
              aspectRatio="aspect-[4/5]"
              className="w-full h-full object-cover rounded-3xl border border-stone-200 shadow-xl"
              description="Stressed parent/busy morning kitchen chaos"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
