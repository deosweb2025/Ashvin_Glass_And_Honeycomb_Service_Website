import React, { useEffect, useRef, useState } from 'react';
import { Phone, CheckCircle2, ZoomIn } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PageHeader from '../components/common/PageHeader';
import { siteData } from '../data/siteData';
import { useLightbox } from '../context/LightboxContext';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const { openLightbox } = useLightbox();
  const listRef = useRef(null);
  const [activeServiceId, setActiveServiceId] = useState(siteData.services[0]?.id || '');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !listRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-showcase-anim', {
        y: 12,
        opacity: 0,
        duration: 0.38,
        stagger: 0.04,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: listRef.current,
          start: 'top 95%',
          once: true,
        },
      });
    }, listRef);

    return () => ctx.revert();
  }, []);

  const scrollToService = (id) => {
    setActiveServiceId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#f4f8fa] text-slate-900 min-h-screen">
      {/* 1. Page Header */}
      <PageHeader
        badge="Architectural Services"
        title="Custom Glass, UPVC & Honeycomb Engineering"
        subtitle="Precision fabrication and on-site certified installation across Kolkata, Garia, and South 24 Parganas."
        variant="services"
      />

      {/* 2. Sticky Quick-Jump Service Navigator */}
      <section className="py-4 bg-white/95 border-b border-slate-200/80 sticky top-[68px] z-30 backdrop-blur-xl shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {siteData.services.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollToService(s.id)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold tracking-wide transition-all duration-200 shrink-0 cursor-pointer ${
                  activeServiceId === s.id
                    ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md shadow-teal-600/25'
                    : 'bg-slate-100/90 text-slate-700 hover:text-teal-800 hover:bg-teal-50 border border-slate-200/80'
                }`}
              >
                {s.category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Detailed Luxury Service Catalog */}
      <section ref={listRef} className="relative py-16 lg:py-24 services-glass-bg overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 lg:space-y-20">
          {siteData.services.map((service, index) => {
            const isEven = index % 2 === 1;

            return (
              <div
                key={service.id}
                id={service.id}
                className="service-showcase-anim scroll-mt-36 p-[2px] rounded-[32px] service-border-spin shadow-[0_20px_55px_rgba(15,23,42,0.07)] hover:shadow-[0_28px_65px_rgba(13,148,136,0.16)] transition-shadow duration-500"
              >
                <div className="rounded-[30px] bg-white/95 backdrop-blur-xl p-6 sm:p-10 lg:p-12 glass-sheen">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                    
                    {/* Image Showcase Column (Pure, Unobstructed Photography) */}
                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : ''}`}>
                      <div
                        onClick={() => openLightbox({ type: 'image', src: service.featuredImage, title: service.title, category: service.category }, siteData.gallery)}
                        className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-100 border border-slate-200 cursor-pointer shadow-lg"
                      >
                        <img
                          src={service.featuredImage}
                          alt={service.title}
                          className="w-full h-full object-cover brightness-[1.03] transition-transform duration-700 group-hover:scale-106"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                        {/* Frosted Category Pill */}
                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/90 backdrop-blur-md text-teal-800 border border-white/80 shadow-xs">
                          {service.category}
                        </span>

                        {/* Subtle Hover Zoom Icon */}
                        <div className="absolute bottom-4 right-4 p-2 rounded-xl bg-white/90 backdrop-blur-md text-teal-700 shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                          <ZoomIn className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Additional Thumbnail Strip */}
                      {service.galleryImages && service.galleryImages.length > 1 && (
                        <div className="grid grid-cols-4 gap-2.5 mt-3.5">
                          {service.galleryImages.map((imgSrc, imgIdx) => (
                            <div
                              key={imgIdx}
                              onClick={() => openLightbox({ type: 'image', src: imgSrc, title: `${service.title} — Sample ${imgIdx + 1}`, category: service.category }, siteData.gallery)}
                              className="group relative rounded-xl overflow-hidden aspect-video cursor-pointer border border-slate-200 hover:border-teal-500 transition-all hover:scale-105 shadow-2xs"
                            >
                              <img
                                src={imgSrc}
                                alt={`${service.title} detail ${imgIdx + 1}`}
                                className="w-full h-full object-cover group-hover:brightness-110 transition-all"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Text & Specifications Column */}
                    <div className={`lg:col-span-6 space-y-5 ${isEven ? 'lg:order-1' : ''}`}>
                      <div className="flex items-center gap-3 text-teal-700 text-xs font-extrabold tracking-[0.2em] uppercase">
                        <span className="w-7 h-[2px] bg-teal-600 inline-block" />
                        <span>{service.category}</span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-black text-slate-900 tracking-tight leading-[1.15]">
                        {service.title}
                      </h2>

                      <p className="text-sm font-bold text-teal-700">
                        {service.tagline}
                      </p>

                      <p className="text-sm text-slate-600 leading-relaxed font-medium">
                        {service.description}
                      </p>

                      {/* Key Features Checklist */}
                      <div className="space-y-3 pt-1">
                        <h4 className="text-[11px] uppercase tracking-[0.18em] font-extrabold text-slate-800">
                          Key Specifications & Engineering
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700 font-medium">
                          {service.features.map((feat, fIdx) => (
                            <li
                              key={fIdx}
                              className="flex items-start gap-2 bg-slate-50/90 hover:bg-white p-3 rounded-xl border border-slate-200/80 hover:border-teal-300 transition-colors"
                            >
                              <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Glossy Action Buttons */}
                      <div className="flex flex-wrap items-center gap-3.5 pt-3">
                        <a
                          href={`tel:${siteData.contact.phone}`}
                          className="glass-sheen flex items-center gap-2 px-6 py-3 rounded-xl font-extrabold text-xs sm:text-sm text-white bg-gradient-to-r from-teal-600 via-teal-600 to-cyan-600 hover:brightness-110 shadow-lg shadow-teal-600/25 transition-all hover:scale-[1.02]"
                        >
                          <Phone className="w-4 h-4" />
                          <span>Call Arjun Chakraborty</span>
                        </a>

                        <a
                          href={`https://wa.me/${siteData.contact.whatsapp}?text=Hello%20Arjun%20Ji,%20I%20want%20to%20get%20a%20quote%20for%20${encodeURIComponent(service.title)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm text-emerald-800 bg-emerald-50 border border-emerald-300 hover:bg-emerald-100 transition-colors"
                        >
                          <svg className="w-4 h-4 fill-emerald-600" viewBox="0 0 24 24">
                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                          </svg>
                          <span>WhatsApp Quote</span>
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}

          {/* Bottom Consultation Banner */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#091c22] via-[#0d2a33] to-[#091c22] border border-teal-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden hero-gloss-sweep">
            <div className="relative z-10 space-y-2 max-w-2xl">
              <div className="flex items-center gap-2.5 text-teal-300 text-[11px] font-extrabold tracking-[0.2em] uppercase">
                <span className="w-6 h-[2px] bg-teal-400 inline-block" />
                <span>Free Site Survey in Kolkata</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Need Laser Measurement or a Custom Estimate?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-medium">
                Book an on-site visit from Arjun Chakraborty and our engineering team anywhere in Garia, South 24 Parganas, and Greater Kolkata.
              </p>
            </div>

            <a
              href={`tel:${siteData.contact.phone}`}
              className="relative z-10 glass-sheen flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:brightness-110 shadow-lg shadow-teal-500/25 transition-all hover:scale-[1.03] shrink-0"
            >
              <Phone className="w-4 h-4" />
              <span>Call {siteData.contact.displayPhone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
