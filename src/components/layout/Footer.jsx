import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ChevronRight, Clock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteData } from '../../data/siteData';
import BrandLogo from '../common/BrandLogo';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.footer-col-anim', {
        y: 16,
        opacity: 0,
        duration: 0.42,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 95%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#091c22] text-slate-200 pt-16 pb-24 md:pb-8 overflow-hidden hero-gloss-sweep"
    >
      {/* Animated Top Prismatic Laser Border */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-teal-900/60 overflow-hidden">
        <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-teal-300 to-transparent border-light-sweep" />
      </div>

      {/* Animated Ambient Ocean-Glass Light Orbs */}
      <div className="absolute -top-12 left-1/5 w-96 h-96 bg-teal-500/12 rounded-full blur-3xl pointer-events-none animate-orb-slow" />
      <div
        className="absolute -bottom-16 right-1/5 w-96 h-96 bg-cyan-500/12 rounded-full blur-3xl pointer-events-none animate-orb-slow"
        style={{ animationDelay: '3.5s' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          
          {/* Col 1: Brand & Craftsmanship */}
          <div className="footer-col-anim space-y-4">
            <div className="flex items-center gap-3 group">
              <BrandLogo size="sm" />
              <div>
                <h3 className="font-extrabold text-base text-white tracking-tight">
                  ASHVIN GLASS
                </h3>
                <p className="text-[10px] text-teal-300 font-bold tracking-widest uppercase">
                  & HONEYCOMB SERVICE
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Kolkata's specialist in architectural UPVC & aluminium doors/windows, luxury shower enclosures, smart LED mirrors, honeycomb partitions, mosquito nets, and polycarbonate sliding systems.
            </p>

            <div className="pt-2">
              <p className="text-xs font-semibold text-slate-200">
                Founder / Contact: <span className="text-teal-300 font-bold">{siteData.company.founder}</span>
              </p>
              <div className="flex items-center gap-2 mt-2 text-xs text-slate-300">
                <Clock className="w-3.5 h-3.5 text-teal-300" />
                <span>Mon - Sat: 9:00 AM - 8:30 PM</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="footer-col-anim">
            <h4 className="text-xs uppercase font-extrabold tracking-wider text-teal-300 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              {siteData.navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-slate-300 hover:text-teal-300 flex items-center gap-2 transition-all duration-200 hover:translate-x-1.5 font-medium"
                  >
                    <ChevronRight className="w-3 h-3 text-teal-400" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Core Specializations */}
          <div className="footer-col-anim">
            <h4 className="text-xs uppercase font-extrabold tracking-wider text-teal-300 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              Our Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-300 font-medium">
              <li className="hover:text-teal-200 hover:translate-x-1 transition-all duration-200">• UPVC Doors & Windows</li>
              <li className="hover:text-teal-200 hover:translate-x-1 transition-all duration-200">• Aluminium Sliding & Casement</li>
              <li className="hover:text-teal-200 hover:translate-x-1 transition-all duration-200">• Toughened Shower Enclosures</li>
              <li className="hover:text-teal-200 hover:translate-x-1 transition-all duration-200">• Smart Touch LED Mirrors</li>
              <li className="hover:text-teal-200 hover:translate-x-1 transition-all duration-200">• Any Kind of Glass & Mirror Work</li>
              <li className="hover:text-teal-200 hover:translate-x-1 transition-all duration-200">• Honeycomb Partitions & Blinds</li>
              <li className="hover:text-teal-200 hover:translate-x-1 transition-all duration-200">• Pleated Mosquito Nets</li>
              <li className="hover:text-teal-200 hover:translate-x-1 transition-all duration-200">• Polycarbonate Sliding Systems</li>
            </ul>
          </div>

          {/* Col 4: Contact & Workshop Location */}
          <div className="footer-col-anim space-y-3">
            <h4 className="text-xs uppercase font-extrabold tracking-wider text-teal-300 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              Visit & Contact Us
            </h4>

            <div className="flex items-start gap-2.5 text-xs text-slate-200">
              <MapPin className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                {siteData.location.address}
              </p>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-slate-200">
              <Phone className="w-4 h-4 text-teal-300 shrink-0" />
              <a
                href={`tel:${siteData.contact.phone}`}
                className="hover:text-teal-300 font-bold transition-colors"
              >
                +91 {siteData.contact.phone}
              </a>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-slate-200">
              <Mail className="w-4 h-4 text-teal-300 shrink-0" />
              <a
                href={`mailto:${siteData.contact.email}`}
                className="hover:text-teal-300 font-medium transition-colors"
              >
                {siteData.contact.email}
              </a>
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/${siteData.contact.whatsapp}?text=${encodeURIComponent(siteData.contact.whatsappDefaultMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-sheen inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 hover:bg-emerald-500/30 transition-all hover:scale-[1.02]"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span>Instant WhatsApp Inquiry</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar centered in the middle with mandatory attribution and NO 'all right reserved' */}
        <div className="footer-col-anim pt-8 flex flex-col items-center justify-center text-center text-xs text-slate-400 gap-2">
          <p>
            {siteData.company.name} • {siteData.company.establishedLocation}
          </p>

          <div className="flex items-center justify-center text-xs">
            <span>Website crafted by</span>
            <a
              href="https://www.teamdeoskolkata.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold hover:text-red-700 transition-colors duration-300 ml-1"
            >
              Digital Exposure Online Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
