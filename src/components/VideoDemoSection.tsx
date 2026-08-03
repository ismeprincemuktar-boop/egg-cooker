import React from 'react';
import { Video } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';

export const VideoDemoSection: React.FC = () => {
  const videoSteps = [
    { title: '1. Adding Water', desc: 'Precision water level measuring cup included.' },
    { title: '2. Putting Eggs', desc: 'Fits 1 to 6 eggs neatly in the stainless tray.' },
    { title: '3. Switching On', desc: 'Single one-touch click button operation.' },
    { title: '4. Finished Eggs', desc: 'Automatic shut-off when steaming completes.' },
    { title: '5. Easy Peeling', desc: 'Shell slides off effortless in one smooth peel!' },
  ];

  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 bg-white border-b border-amber-100 text-slate-900">
      <div className="max-w-5xl mx-auto space-y-4">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-widest shadow-sm">
            <Video className="w-4 h-4 text-amber-600" />
            <span>Step-By-Step Video Breakdown</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Watch How{' '}
            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
              Simple It Is To Use
            </span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            See the exact step-by-step process of preparing delicious, hot, easy-peel eggs in minutes.
          </p>
        </div>

        {/* Video Placeholder VIDEO 2 */}
        <div className="rounded-3xl overflow-hidden shadow-xl border-2 border-amber-300 bg-white">
          <MediaPlaceholder
            id="VIDEO 2"
            type="video"
            aspectRatio="aspect-video"
            className="w-full h-full"
            description="Step-by-step guide showing water pouring, egg placement, single switch, auto shutoff & easy peel"
          />
        </div>

        {/* Step Breakdown Cards under Video */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {videoSteps.map((s, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-white border border-slate-200 text-center space-y-1 shadow-sm">
              <span className="w-6 h-6 mx-auto rounded-full bg-amber-100 text-amber-900 font-bold text-xs flex items-center justify-center border border-amber-300">
                {idx + 1}
              </span>
              <h4 className="text-xs font-bold text-slate-900">{s.title}</h4>
              <p className="text-[11px] text-slate-600 leading-tight">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
