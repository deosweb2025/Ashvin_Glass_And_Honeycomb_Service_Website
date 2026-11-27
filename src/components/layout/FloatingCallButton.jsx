import React from 'react';
import { Phone } from 'lucide-react';
import { siteData } from '../../data/siteData';

const FloatingCallButton = () => {
  const whatsappUrl = `https://wa.me/${siteData.contact.whatsapp}?text=${encodeURIComponent(siteData.contact.whatsappDefaultMessage)}`;

  return (
    <>
      {/* Desktop Corner Floating Action Buttons (md and up) */}
      <div className="hidden md:flex fixed bottom-6 right-5 z-40 flex-col items-end gap-3.5 select-none">
        {/* Animated Floating WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Arjun Chakraborty"
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-2xl shadow-emerald-500/45 transition-all duration-300 hover:scale-110 active:scale-95"
        >
          <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-60 animate-ping pointer-events-none" />
          
          <svg className="w-7 h-7 fill-current relative z-10" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>

          <span className="absolute right-16 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white whitespace-nowrap shadow-lg border border-emerald-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            WhatsApp: {siteData.contact.founder}
          </span>
        </a>

        {/* Animated Floating Call Button (Glacier Ice Teal) */}
        <a
          href={`tel:${siteData.contact.phone}`}
          aria-label="Direct Phone Call to Arjun Chakraborty"
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-teal-700 via-teal-600 to-cyan-500 text-white shadow-2xl shadow-teal-600/45 transition-all duration-300 hover:scale-110 active:scale-95"
        >
          <span className="absolute inset-0 rounded-full bg-teal-400 opacity-60 animate-ping pointer-events-none" />

          <Phone className="w-6 h-6 stroke-[2.5] relative z-10 animate-bounce" />

          <span className="absolute right-16 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-teal-200 whitespace-nowrap shadow-lg border border-teal-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            Call: {siteData.contact.displayPhone}
          </span>
        </a>
      </div>

      {/* Sleek Mobile Bottom Quick-Action Dock (< md) */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.18)] p-1.5 flex items-center gap-2 select-none">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="relative flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500 active:scale-95 text-white font-bold text-xs shadow-sm shadow-emerald-500/30 transition-transform"
        >
          <span className="w-2 h-2 rounded-full bg-white animate-ping absolute left-3 opacity-75" />
          <svg className="w-4 h-4 fill-current relative z-10" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
          <span>WhatsApp</span>
        </a>

        <a
          href={`tel:${siteData.contact.phone}`}
          aria-label="Call Arjun Chakraborty"
          className="relative flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 active:scale-95 text-white font-bold text-xs shadow-sm shadow-teal-600/30 transition-transform"
        >
          <Phone className="w-4 h-4 animate-pulse" />
          <span>Call Now</span>
        </a>
      </div>
    </>
  );
};

export default FloatingCallButton;
