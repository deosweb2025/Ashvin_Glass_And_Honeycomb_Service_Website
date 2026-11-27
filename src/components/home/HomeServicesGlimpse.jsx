import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ZoomIn, Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteData } from '../../data/siteData';
import { useLightbox } from '../../context/LightboxContext';

gsap.registerPlugin(ScrollTrigger);

const HomeServicesGlimpse = () => {
  const { openLightbox } = useLightbox();
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-card-anim', {
        y: 12,
        opacity: 0,
        duration: 0.38,
        stagger: 0.04,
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
    <section ref={sectionRef} className="relative py-20 lg:py-24 services-glass-bg overflow-hidden border-b border-slate-200/80">
      {/* Subtle Ambient Architectural Light Glow */}
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-teal-400/15 rounded-full blur-[120px] pointer-events-none animate-orb-slow" />
      <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-cyan-400/15 rounded-full blur-[120px] pointer-events-none animate-orb-slow" style={{ animationDelay: '4s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Clean Architectural Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3 text-teal-700 text-xs font-extrabold tracking-[0.2em] uppercase">
              <span className="w-7 h-[2px] bg-teal-600 inline-block" />
              <span>Our Core Specializations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-slate-900 tracking-tight leading-[1.15]">
              Comprehensive Architectural{' '}
              <span className="bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Glass & Framing
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
              Custom fabrication and precision installation crafted specifically for residences, luxury apartments, and commercial sites in Kolkata.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-extrabold text-teal-700 hover:text-teal-800 uppercase tracking-[0.15em] group shrink-0"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>

        {/* Luxury Edge-to-Edge Architectural Service Cards with Animated Rotating Prismatic Border */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {siteData.services.slice(0, 6).map((service) => (
            <div
              key={service.id}
              className="service-card-anim group relative p-[2px] rounded-[26px] service-border-spin shadow-[0_10px_35px_rgba(15,23,42,0.06)] hover:shadow-[0_24px_55px_rgba(13,148,136,0.18)] transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative flex flex-col justify-between h-full rounded-[24px] bg-white overflow-hidden glass-sheen">
              {/* Full-Bleed Top Architectural Photo */}
              <div>
                <div
                  onClick={() => openLightbox({ type: 'image', src: service.featuredImage, title: service.title, category: service.category })}
                  className="relative h-56 w-full overflow-hidden cursor-pointer bg-slate-100"
                >
                  <img
                    src={service.featuredImage}
                    alt={service.title}
                    className="w-full h-full object-cover brightness-[1.02] transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent pointer-events-none" />

                  {/* Frosted Category Pill */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/90 backdrop-blur-md text-teal-800 border border-white/80 shadow-sm">
                    {service.category}
                  </span>

                  {/* Subtle Hover Zoom Indicator */}
                  <div className="absolute bottom-3.5 right-3.5 p-2 rounded-xl bg-white/90 backdrop-blur-md text-teal-700 shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 pb-4">
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs text-teal-700 font-bold mt-1 mb-2.5">
                    {service.tagline}
                  </p>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Key Feature Highlights */}
                  <ul className="space-y-2 text-[11px] text-slate-700 font-medium border-t border-slate-100 pt-3.5">
                    {service.features.slice(0, 2).map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="flex items-center justify-between px-6 py-4 bg-slate-50/70 border-t border-slate-100 mt-auto">
                <Link
                  to={`/services#${service.id}`}
                  className="text-xs font-extrabold text-slate-700 hover:text-teal-700 flex items-center gap-1.5 transition-colors"
                >
                  <span>Explore Specs</span>
                  <ArrowRight className="w-3.5 h-3.5 text-teal-600 group-hover:translate-x-1 transition-transform" />
                </Link>

                <a
                  href={`https://wa.me/${siteData.contact.whatsapp}?text=Hello%20Arjun%20Ji,%20I%20am%20inquiring%20about%20${encodeURIComponent(service.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 text-xs font-bold text-teal-800 bg-teal-50 hover:bg-teal-600 hover:text-white rounded-xl border border-teal-200 hover:border-teal-600 transition-all duration-200"
                >
                  Quick Quote
                </a>
              </div>
              </div>
            </div>
          ))}
        </div>

        {/* Luxury Architectural Consultation Banner */}
        <div className="service-card-anim mt-12 p-7 sm:p-9 rounded-3xl bg-gradient-to-r from-[#091c22] via-[#0d2a33] to-[#091c22] border border-teal-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl relative overflow-hidden hero-gloss-sweep">
          <div className="relative z-10 space-y-1.5">
            <h4 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
              Have a Custom Requirement or Site Measurement in Mind?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 font-medium">
              Polycarbonate sliding, mosquito nets, lacquered wall mirrors, shower cubicles & UPVC frames across Kolkata.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-3 shrink-0">
            <a
              href={`tel:${siteData.contact.phone}`}
              className="glass-sheen flex items-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:brightness-110 shadow-lg shadow-teal-500/25 transition-all hover:scale-[1.02]"
            >
              <Phone className="w-4 h-4" />
              <span>Call Arjun Chakraborty</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HomeServicesGlimpse;
