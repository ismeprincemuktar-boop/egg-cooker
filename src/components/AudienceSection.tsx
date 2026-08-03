import React from 'react';
import { AUDIENCES_DATA } from '../data/landingData';
import { Users, Briefcase, GraduationCap, Dumbbell, Calendar, Hotel, CheckCircle } from 'lucide-react';

export const AudienceSection: React.FC = () => {
  const getAudienceIcon = (name: string) => {
    switch (name) {
      case 'Users': return <Users className="w-6 h-6 text-amber-600" />;
      case 'Briefcase': return <Briefcase className="w-6 h-6 text-amber-600" />;
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-amber-600" />;
      case 'Dumbbell': return <Dumbbell className="w-6 h-6 text-amber-600" />;
      case 'Calendar': return <Calendar className="w-6 h-6 text-amber-600" />;
      default: return <Hotel className="w-6 h-6 text-amber-600" />;
    }
  };

  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 bg-white border-b border-amber-100 text-slate-900">
      <div className="max-w-7xl mx-auto space-y-4">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-widest shadow-sm">
            <Users className="w-4 h-4 text-amber-600" />
            <span>Target Audience</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Who Is This{' '}
            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
              Egg Cooker For?
            </span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base">
            Whether you are running a busy family home or managing a commercial kitchen, this automatic cooker saves time and stress.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AUDIENCES_DATA.map((aud, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-amber-400 transition-all hover:-translate-y-1 space-y-3 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center">
                  {getAudienceIcon(aud.icon)}
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  {aud.title}
                </h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed pl-1">
                {aud.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
