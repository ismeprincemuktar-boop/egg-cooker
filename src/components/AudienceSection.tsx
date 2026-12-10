import React from 'react';
import { AUDIENCES_DATA } from '../data/landingData';
import { Users, Briefcase, GraduationCap, Dumbbell, Calendar, Hotel } from 'lucide-react';
import { MediaPlaceholder } from './MediaPlaceholder';
import { OrderCtaButton } from './OrderCtaButton';

interface AudienceSectionProps {
  onOrderClick: () => void;
}

export const AudienceSection: React.FC<AudienceSectionProps> = ({ onOrderClick }) => {
  const getAudienceIcon = (name: string) => {
    switch (name) {
      case 'Users':
        return <Users className="w-6 h-6 text-[#021d3a]" />;
      case 'Briefcase':
        return <Briefcase className="w-6 h-6 text-[#021d3a]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-[#021d3a]" />;
      case 'Dumbbell':
        return <Dumbbell className="w-6 h-6 text-[#021d3a]" />;
      case 'Calendar':
        return <Calendar className="w-6 h-6 text-[#021d3a]" />;
      default:
        return <Hotel className="w-6 h-6 text-[#021d3a]" />;
    }
  };

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f4f7fb] text-slate-900">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <div className="space-y-3 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-[#021d3a] tracking-tight leading-tight">
            WHO IS THIS EGG COOKER BUILT FOR?
          </h2>
          <p className="text-slate-600 text-lg sm:text-2xl font-medium">
            From school mornings to gym meal prep, save 20 minutes every day.
          </p>
        </div>

        {/* Two Lifestyle Image Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          <div className="rounded-2xl overflow-hidden border-2 border-slate-200 shadow-lg bg-white">
            <MediaPlaceholder
              id="IMAGE 14"
              aspectRatio="aspect-[4/3]"
              className="w-full rounded-none"
              description="Busy parents serving healthy breakfast eggs before school"
              caption="Busy Parents & School Mornings"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border-2 border-slate-200 shadow-lg bg-white">
            <MediaPlaceholder
              id="IMAGE 16"
              aspectRatio="aspect-[4/3]"
              className="w-full rounded-none"
              description="High protein boiled egg fitness meal prep bowl"
              caption="Fitness Lovers & Daily Protein Prep"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {AUDIENCES_DATA.map((aud, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 text-center hover:-translate-y-0.5 transition-transform"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-[#f8e71c] flex items-center justify-center">
                {getAudienceIcon(aud.icon)}
              </div>
              <h3 className="text-lg font-extrabold text-[#021d3a]">{aud.title}</h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">{aud.desc}</p>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <OrderCtaButton
            onClick={onOrderClick}
            label="Claim Today's Offer"
            sublabel="Free Delivery · Payment on Delivery"
            variant="navy"
          />
        </div>
      </div>
    </section>
  );
};
