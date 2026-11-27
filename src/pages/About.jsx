import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Phone, ArrowRight, Layers, Grid, ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PageHeader from '../components/common/PageHeader';
import { siteData } from '../data/siteData';
import { useLightbox } from '../context/LightboxContext';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const { openLightbox } = useLightbox();
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-page-anim', {
        y: 12,
        opacity: 0,
        duration: 0.38,
        stagger: 0.04,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: pageRef.current,
          start: 'top 95%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const bentoImages = [
    { src: '/images/header-4.jpg', title: 'Seafoam-Teal Frameless Glass Enclosure', category: 'Shower Enclosure' },
    { src: '/images/hero-1.jpg', title: 'LED-Lit Black-Framed Glass Cabinetry', category: 'Glass Works' },
    { src: '/images/hero-2.jpg', title: 'Organic Backlit LED Vanity Mirror & Shower', category: 'LED Mirrors' },
  ];

  return (
    <div ref={pageRef} className="bg-[#f4f8fa] text-slate-900 min-h-screen">
      {/* 1. Page Header */}
      <PageHeader
        badge="About The Company"
        title="Mastering Architectural Glass & Honeycomb Engineering"
        subtitle="Dedicated to high-precision UPVC, Aluminium, Shower Glass, LED Mirrors, and Honeycomb systems across Kolkata."
        variant="about"
      />

      {/* 2. Founder & Company Overview with Luxury Bento Image Card Layout */}
      <section className="py-20 lg:py-24 relative overflow-hidden bg-white border-b border-slate-200/80">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            
            {/* Left: 3-Image Architectural Bento Card Montage (Pure, Clean, Zero Text Overlays) */}
            <div className="about-page-anim lg:col-span-5 space-y-3.5">
              {/* Top Primary Showcase Image with Rotating Prismatic Border */}
              <div
                onClick={() => openLightbox({ type: 'image', ...bentoImages[0] }, bentoImages)}
                className="group p-[2px] rounded-[26px] service-border-spin shadow-[0_20px_50px_rgba(15,23,42,0.12)] cursor-pointer"
              >
                <div className="relative rounded-[24px] overflow-hidden bg-slate-100 aspect-[16/11] glass-sheen">
                  <img
                    src={bentoImages[0].src}
                    alt={bentoImages[0].title}
                    className="w-full h-full object-cover brightness-[1.03] group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>

              {/* Bottom 2-Column Bento Pair */}
              <div className="grid grid-cols-2 gap-3.5">
                {bentoImages.slice(1).map((imgItem, idx) => (
                  <div
                    key={idx}
                    onClick={() => openLightbox({ type: 'image', ...imgItem }, bentoImages)}
                    className="group p-[2px] rounded-2xl service-border-spin shadow-[0_12px_30px_rgba(15,23,42,0.08)] cursor-pointer"
                  >
                    <div className="relative rounded-[14px] overflow-hidden bg-slate-100 aspect-[4/3] glass-sheen">
                      <img
                        src={imgItem.src}
                        alt={imgItem.title}
                        className="w-full h-full object-cover brightness-[1.03] group-hover:scale-108 transition-transform duration-700"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Clean Caption Outside the Bento Cards */}
              <div className="pt-1 flex items-center justify-between text-xs text-slate-600 font-semibold">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-[2px] bg-teal-600 inline-block shrink-0" />
                  <span>Supervised by {siteData.company.founder} — Garia, Kolkata</span>
                </div>
              </div>
            </div>

            {/* Right: Detailed Editorial Story */}
            <div className="about-page-anim lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3 text-teal-700 text-xs font-extrabold tracking-[0.2em] uppercase">
                <span className="w-7 h-[2px] bg-teal-600 inline-block" />
                <span>Our Heritage & Vision</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-slate-900 tracking-tight leading-[1.15]">
                Where Engineering Precision Meets{' '}
                <span className="bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  Glass Aesthetics
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                Operating from <strong className="text-slate-900">36 Gostatala, Tripti Kamal (3rd Floor), Garia, Kolkata</strong>, <strong className="text-slate-900">{siteData.company.name}</strong> was established under the leadership of <strong className="text-slate-900">{siteData.company.founder}</strong> to provide residential homeowners, architects, and interior designers with uncompromising quality in architectural glass, fenestration, and insect screening.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                Whether you need frameless shower enclosures that resist Kolkata's hard-water staining, acoustic UPVC windows that eliminate busy street traffic noise, elegant backlit LED vanity mirrors with touch dimmers, or smooth retractable honeycomb mosquito screens that protect your family, we handle each stage from laser site measurement to precision installation.
              </p>

              {/* Core Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 space-y-2 shadow-xs hover:shadow-md hover:border-teal-300 transition-all duration-300">
                  <div className="flex items-center gap-2.5 text-teal-800 font-bold text-sm">
                    <div className="p-2 rounded-lg bg-teal-50 text-teal-700 border border-teal-200">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <span>Certified Toughened Glass</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Grade-A safety tempered glass resistant to thermal stress and high impact.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 space-y-2 shadow-xs hover:shadow-md hover:border-teal-300 transition-all duration-300">
                  <div className="flex items-center gap-2.5 text-teal-800 font-bold text-sm">
                    <div className="p-2 rounded-lg bg-teal-50 text-teal-700 border border-teal-200">
                      <Award className="w-4 h-4" />
                    </div>
                    <span>Hardware Durability</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    SS-304 stainless steel, solid brass hinges, and corrosion-free aluminium guides.
                  </p>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <a
                  href={`tel:${siteData.contact.phone}`}
                  className="glass-sheen flex items-center gap-2 px-6 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm text-white bg-gradient-to-r from-teal-600 via-teal-600 to-cyan-600 hover:brightness-110 shadow-lg shadow-teal-600/25 transition-all hover:scale-[1.02]"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Arjun Chakraborty: {siteData.contact.displayPhone}</span>
                </a>

                <Link
                  to="/services"
                  className="px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-slate-800 bg-white/95 hover:bg-slate-50 border border-slate-300 transition-colors shadow-xs"
                >
                  Browse Our Services
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 3. Materials & Craftsmanship Standard (Zero Numbering, Clean Architectural Icons) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-3 text-teal-700 text-xs font-extrabold tracking-[0.2em] uppercase">
              <span className="w-7 h-[2px] bg-teal-600 inline-block" />
              <span>Quality Benchmark</span>
              <span className="w-7 h-[2px] bg-teal-600 inline-block" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Our Uncompromising <span className="bg-gradient-to-r from-teal-700 to-cyan-600 bg-clip-text text-transparent">Material Standards</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              Every profile, glass sheet, and honeycomb mesh is thoroughly vetted for maximum durability under Kolkata's tropical heat and heavy monsoons.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <div className="p-[2px] rounded-3xl service-border-spin shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="h-full p-7 rounded-[22px] bg-white space-y-3.5 glass-sheen">
                <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">Architectural Glass</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Toughened safety glass (8mm, 10mm, 12mm), extra-clear low-iron float glass, frosted privacy panels, fluted glass, and tinted panels cut with diamond-wheel edge polish.
                </p>
              </div>
            </div>

            <div className="p-[2px] rounded-3xl service-border-spin shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="h-full p-7 rounded-[22px] bg-white space-y-3.5 glass-sheen">
                <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">UPVC & Heavy Aluminium</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  High-gauge extrusion profiles engineered with multi-point locking, double weatherstripping, and acoustic thermal damping for peaceful home sanctuaries.
                </p>
              </div>
            </div>

            <div className="p-[2px] rounded-3xl service-border-spin shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="h-full p-7 rounded-[22px] bg-white space-y-3.5 glass-sheen">
                <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700">
                  <Grid className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">Honeycomb & Mosquito Screens</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Durable cellular accordion folds and high-tensile fiberglass insect mesh equipped with caterpillar bottom tracks and anti-wind tension cords.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Frequently Asked Questions */}
      <section className="py-20 services-glass-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <div className="inline-flex items-center gap-3 text-teal-700 text-xs font-extrabold tracking-[0.2em] uppercase">
              <span className="w-7 h-[2px] bg-teal-600 inline-block" />
              <span>Questions & Answers</span>
              <span className="w-7 h-[2px] bg-teal-600 inline-block" />
            </div>
            <h2 className="text-3xl font-black text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3.5">
            {siteData.faq.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xs overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between p-5 text-left gap-4 cursor-pointer"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      {item.q}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-teal-600 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium border-t border-slate-100 mt-1 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/contact"
              className="glass-sheen inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-teal-600 to-cyan-600 hover:brightness-110 shadow-lg shadow-teal-600/25 transition-all"
            >
              <span>Have More Questions? Contact Arjun Ji</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
