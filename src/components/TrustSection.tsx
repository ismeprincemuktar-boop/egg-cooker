import React from 'react';
import { Star, ShieldCheck, CheckCircle } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';
import { TESTIMONIALS_DATA } from '../data/landingData';

export const TrustSection: React.FC = () => {
  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 bg-white border-b border-amber-100 text-slate-900">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Section Header */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-widest shadow-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Social Proof & Trust Badges</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Trusted By Thousands Across{' '}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-600 bg-clip-text text-transparent">
              Nigeria
            </span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base">
            Real customer feedback, Google reviews, and unboxing video testimonials.
          </p>
        </div>

        {/* Platform Trust Ratings Header Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Google Reviews Badge */}
          <div className="p-6 rounded-3xl bg-stone-50 border border-stone-200 flex items-center justify-between shadow-sm">
            <div>
              <div className="text-xs text-stone-600 font-bold uppercase tracking-wider">
                Google Customer Reviews
              </div>
              <div className="text-2xl font-black text-stone-950 flex items-center gap-2 mt-1">
                4.9 / 5.0
                <span className="text-xs text-amber-700 font-mono">(1,420+ Reviews)</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-xl font-bold">
              🌐
            </div>
          </div>

          {/* Facebook Reviews Badge */}
          <div className="p-6 rounded-3xl bg-stone-50 border border-stone-200 flex items-center justify-between shadow-sm">
            <div>
              <div className="text-xs text-stone-600 font-bold uppercase tracking-wider">
                Facebook Recommendation
              </div>
              <div className="text-2xl font-black text-stone-950 flex items-center gap-2 mt-1">
                98% Positive
                <span className="text-xs text-emerald-700 font-mono">(3,800+ Votes)</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-xl font-bold">
              👍
            </div>
          </div>

          {/* Guarantee Badge */}
          <div className="p-6 rounded-3xl bg-stone-50 border border-stone-200 flex items-center justify-between shadow-sm">
            <div>
              <div className="text-xs text-stone-600 font-bold uppercase tracking-wider">
                100% Risk Free
              </div>
              <div className="text-lg font-black text-emerald-800 mt-1">
                Inspect Before Payment
              </div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-xl font-bold">
              🛡️
            </div>
          </div>
        </div>

        {/* Video Testimonials Section (VIDEO 3, VIDEO 4, & VIDEO 5) */}
        <div className="space-y-6">
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 text-center">
            Verified Customer Unboxing & Video Reviews
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-stone-200 bg-slate-900 aspect-[9/16] min-h-[420px]">
              <MediaPlaceholder
                id="VIDEO 3"
                type="video"
                aspectRatio="aspect-square"
                className="w-full h-full"
                description="Customer unboxing and first-time usage review"
              />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-xl border border-stone-200 bg-slate-900 aspect-[9/16] min-h-[420px]">
              <MediaPlaceholder
                id="VIDEO 4"
                type="video"
                aspectRatio="aspect-square"
                className="w-full h-full"
                description="Morning breakfast demonstration by a verified parent"
              />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-xl border border-stone-200 bg-slate-900 aspect-[9/16] min-h-[420px]">
              <MediaPlaceholder
                id="VIDEO 5"
                type="video"
                aspectRatio="aspect-square"
                className="w-full h-full"
                description="Fast 8-minute egg boiling results"
              />
            </div>
          </div>
        </div>

        {/* Written Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS_DATA.map((rev) => (
            <div
              key={rev.id}
              className="p-6 rounded-3xl bg-stone-50 border border-stone-200 space-y-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 border border-amber-300 text-amber-900 font-bold flex items-center justify-center text-sm">
                    {rev.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-stone-950">{rev.author}</h4>
                    <p className="text-xs text-stone-500">{rev.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  ))}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                "{rev.comment}"
              </p>

              <div className="flex items-center justify-between text-[11px] text-stone-500 pt-2 border-t border-stone-200">
                <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                  <CheckCircle className="w-3 h-3 text-emerald-600" /> Verified Purchase
                </span>
                <span>{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
