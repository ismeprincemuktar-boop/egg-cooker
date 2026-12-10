import React from 'react';
import { ShieldCheck, Truck } from 'lucide-react';
import { ContactSettings } from '../types';

interface HeaderProps {
  contact: ContactSettings;
  onOpenOrderForm: () => void;
}

export const Header: React.FC<HeaderProps> = ({ contact }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-100 text-slate-900 shadow-sm py-2.5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Brand Name */}
        <div className="flex items-center gap-2">
          <span className="text-lg sm:text-xl font-black tracking-tight bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
            {contact.businessName || 'AUTOMATIC EGG COOKER'}
          </span>
        </div>

        {/* Subtle Trust Badge */}
        <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-slate-700">
          <div className="hidden sm:flex items-center gap-1.5 bg-amber-50 border border-amber-200/80 px-3 py-1 rounded-full text-amber-900">
            <Truck className="w-4 h-4 text-amber-600" />
            <span>Free Express Delivery</span>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200/80 px-2.5 sm:px-3 py-1 rounded-full text-emerald-900 font-bold whitespace-nowrap">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Free Delivery · Pay On Delivery</span>
          </div>
        </div>
      </div>
    </header>
  );
};


