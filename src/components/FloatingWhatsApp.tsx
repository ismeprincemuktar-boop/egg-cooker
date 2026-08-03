import React from 'react';
import { MessageSquare } from 'lucide-react';
import { ContactSettings } from '../types';

interface FloatingWhatsAppProps {
  contact: ContactSettings;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ contact }) => {
  const whatsappNumber = contact.whatsapp.replace(/[^0-9]/g, '');
  const waUrl = `https://wa.me/${whatsappNumber}?text=Hello!%20I%20want%20to%20order%20the%20Automatic%20Electric%20Egg%20Cooker.`;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 p-3.5 sm:p-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold shadow-2xl shadow-emerald-500/40 transform hover:scale-110 active:scale-95 transition-all flex items-center gap-2 group border-2 border-emerald-300"
      title="Chat on WhatsApp"
    >
      <MessageSquare className="w-6 h-6 fill-stone-950 text-stone-950" />
      <span className="hidden md:inline text-xs font-black uppercase tracking-wider text-stone-950">
        Order via WhatsApp
      </span>
      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-red-500 border-2 border-stone-900 animate-ping" />
    </a>
  );
};
