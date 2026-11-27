import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight, Clock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteData } from '../../data/siteData';

gsap.registerPlugin(ScrollTrigger);

const HomeContactGlimpse = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-glimpse-anim', {
        y: 12,
        opacity: 0,
        duration: 0.38,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 95%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-24 services-glass-bg overflow-hidden">
      {/* Subtle Ambient Architectural Glows */}
      <div className="absolute top-12 left-10 w-80 h-80 bg-teal-300/15 rounded-full blur-[110px] pointer-events-none animate-orb-slow" />
      <div className="absolute bottom-12 right-10 w-80 h-80 bg-cyan-300/15 rounded-full blur-[110px] pointer-events-none animate-orb-slow" style={{ animationDelay: '3s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Luxury Rotating Prismatic-Border Container */}
        <div className="contact-glimpse-anim p-[2px] rounded-[32px] service-border-spin shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
          <div className="rounded-[30px] bg-white/95 backdrop-blur-xl p-7 sm:p-10 lg:p-14 glass-sheen">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

              {/* Left Column: Direct Architectural Contact Plaques */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-3 text-teal-700 text-xs font-extrabold tracking-[0.2em] uppercase">
                  <span className="w-7 h-[2px] bg-teal-600 inline-block" />
                  <span>Get In Touch</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-[1.15]">
                  Ready to Upgrade Your Space with{' '}
                  <span className="bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                    Ashvin Glass
                  </span>?
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  Reach out to <strong className="text-slate-900">{siteData.company.founder}</strong> for free site consultation, quotation, or laser measurement appointments across Garia, South 24 Parganas, and Kolkata.
                </p>

                {/* Architectural Contact Plaques */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50/85 hover:bg-white border border-slate-200/80 hover:border-teal-300 transition-all shadow-2xs">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="text-xs sm:text-sm">
                      <span className="font-bold text-slate-900 block">Workshop & Office Address</span>
                      <span className="text-slate-600 font-medium leading-relaxed">{siteData.location.address}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={`tel:${siteData.contact.phone}`}
                      className="group flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50/85 hover:bg-white border border-slate-200/80 hover:border-teal-300 transition-all shadow-2xs"
                    >
                      <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <span className="text-slate-500 font-semibold block">Direct Call</span>
                        <span className="text-teal-800 font-extrabold">{siteData.contact.displayPhone}</span>
                      </div>
                    </a>

                    <a
                      href={`mailto:${siteData.contact.email}`}
                      className="group flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50/85 hover:bg-white border border-slate-200/80 hover:border-teal-300 transition-all shadow-2xs"
                    >
                      <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="text-xs min-w-0">
                        <span className="text-slate-500 font-semibold block">Email Inquiry</span>
                        <span className="text-teal-800 font-extrabold truncate block">{siteData.contact.email}</span>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Glossy Action Buttons */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href={`tel:${siteData.contact.phone}`}
                    className="glass-sheen flex items-center gap-2 px-6 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm text-white bg-gradient-to-r from-teal-600 via-teal-600 to-cyan-600 hover:brightness-110 shadow-lg shadow-teal-600/25 transition-all hover:scale-[1.02]"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Arjun Chakraborty</span>
                  </a>

                  <Link
                    to="/contact"
                    className="px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-slate-800 bg-slate-100 hover:bg-slate-200/80 border border-slate-300 transition-colors flex items-center gap-2"
                  >
                    <span>Open Contact Page</span>
                    <ArrowRight className="w-4 h-4 text-teal-700" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Framed Glass Map Showcase */}
              <div className="lg:col-span-6">
                <div className="p-[2px] rounded-3xl service-border-spin shadow-xl">
                  <div className="rounded-[22px] overflow-hidden bg-slate-100 aspect-[4/3] w-full relative">
                    <iframe
                      title="Ashvin Glass and Honeycomb Service Garia Kolkata Map"
                      src={siteData.location.mapEmbedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full"
                    />
                    <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 flex items-center justify-between text-xs shadow-lg">
                      <div className="min-w-0 pr-2">
                        <span className="font-extrabold text-slate-900 block truncate">{siteData.company.name}</span>
                        <span className="text-slate-600 font-medium flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3 text-teal-600 shrink-0" />
                          <span>Garia, Kolkata — Mon-Sat: 9 AM - 8:30 PM</span>
                        </span>
                      </div>
                      <a
                        href={siteData.location.mapDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-bold text-[11px] hover:brightness-110 transition-all shadow-sm shrink-0"
                      >
                        Get Directions
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HomeContactGlimpse;
