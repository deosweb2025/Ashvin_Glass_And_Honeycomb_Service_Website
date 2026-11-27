import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight, ZoomIn } from 'lucide-react';
import gsap from 'gsap';
import { siteData } from '../../data/siteData';
import { useLightbox } from '../../context/LightboxContext';

const CinematicHero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = siteData.heroSlider;
  const desktopContentRef = useRef(null);
  const mobileContentRef = useRef(null);
  const { openLightbox } = useLightbox();

  // Change image one after another every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Subtle, crisp GSAP entrance choreography
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (desktopContentRef.current) {
        gsap.from(desktopContentRef.current.querySelectorAll('.hero-anim'), {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
      if (mobileContentRef.current) {
        gsap.from(mobileContentRef.current.querySelectorAll('.m-hero-anim'), {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const active = slides[currentSlide];

  return (
    <>
      {/* ==================== DESKTOP HERO (md and up) ==================== */}
      <section className="hidden md:flex relative h-[100dvh] w-full items-center overflow-hidden pt-20 hero-gloss-sweep">
        {/* 4 Enhanced 16:9 Sliding Background Images with smooth 3s crossfade */}
        <div className="absolute inset-0 z-0">
          {slides.map((slide, index) => {
            const isCurrent = index === currentSlide;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isCurrent ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className={`w-full h-full object-cover object-center transition-transform duration-[4500ms] ease-out brightness-105 contrast-[1.03] ${
                    isCurrent ? 'scale-105' : 'scale-100'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/65 via-slate-950/25 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
              </div>
            );
          })}
        </div>

        {/* Direct Text & Glossy Buttons */}
        <div ref={desktopContentRef} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="max-w-3xl space-y-5">
            <div className="hero-anim flex items-center gap-3 text-teal-200 text-xs font-bold tracking-[0.22em] uppercase drop-shadow-sm">
              <span className="w-8 h-[2px] bg-teal-300 inline-block shrink-0" />
              <span>Ashvin Glass & Honeycomb — Kolkata</span>
            </div>

            <h1 className="hero-anim text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
              Architectural{' '}
              <span className="bg-gradient-to-r from-teal-200 via-cyan-200 to-teal-400 bg-clip-text text-transparent">
                Glass & Honeycomb
              </span>{' '}
              Precision
            </h1>

            <p className="hero-anim text-base lg:text-lg text-slate-100 max-w-2xl leading-relaxed font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
              UPVC & Aluminium Doors, Luxury Shower Enclosures, Smart LED Mirrors, and Honeycomb Systems crafted to perfection in Kolkata.
            </p>

            <div className="hero-anim flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={`tel:${siteData.contact.phone}`}
                className="glass-sheen flex items-center gap-2 px-6 py-3 rounded-xl font-extrabold text-sm text-white bg-gradient-to-b from-teal-500 via-teal-600 to-teal-700 border border-teal-300/60 shadow-[0_8px_25px_rgba(13,148,136,0.45),inset_0_1px_1px_rgba(255,255,255,0.5)] hover:brightness-110 hover:scale-[1.03] transition-all duration-200"
              >
                <Phone className="w-4 h-4 text-white" />
                <span>Call: {siteData.contact.displayPhone}</span>
              </a>

              <Link
                to="/services"
                className="glass-sheen flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-white/15 hover:bg-white/25 border border-white/35 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)] hover:scale-[1.03] transition-all duration-200"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 text-teal-300" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MOBILE CARD-BASED HERO (< md) ==================== */}
      <section className="md:hidden relative min-h-[100dvh] w-full flex flex-col justify-center overflow-hidden pt-24 pb-24 px-4 hero-gloss-sweep">
        {/* Generated Architectural Glass Background Image with Gentle Animated Motion */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/images/mobile-glass-bg.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover animate-mobile-glass-bg"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-white/60" />
        </div>

        {/* 3-Tier Card-Based Mobile Layout: Top Heading -> Middle Image Card -> Bottom Text & Buttons */}
        <div ref={mobileContentRef} className="relative z-10 w-full max-w-md mx-auto space-y-4">
          
          {/* 1. TOP: Eyebrow + Heading */}
          <div className="space-y-2">
            <div className="m-hero-anim flex items-center gap-2.5 text-teal-800 text-[10px] font-extrabold tracking-[0.2em] uppercase">
              <span className="w-6 h-[2px] bg-teal-600 inline-block shrink-0" />
              <span>Ashvin Glass & Honeycomb</span>
            </div>

            <h1 className="m-hero-anim text-[1.7rem] font-black text-slate-900 tracking-tight leading-[1.15]">
              Architectural{' '}
              <span className="bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Glass & Honeycomb
              </span>{' '}
              Precision
            </h1>
          </div>

          {/* 2. MIDDLE: Glossy Glass-Bezel Image Card (slightly bigger + continuous glass sheen) */}
          <div
            onClick={() => openLightbox({ type: 'image', src: active.image, title: active.title, category: active.tag }, slides)}
            className="m-hero-anim p-1.5 rounded-[22px] bg-white/55 backdrop-blur-md border border-white/85 shadow-[0_22px_50px_rgba(13,148,136,0.18),inset_0_1px_2px_rgba(255,255,255,0.95)] cursor-pointer"
          >
            <div className="relative aspect-[16/11.5] w-full rounded-2xl overflow-hidden bg-slate-100 hero-gloss-sweep">
              {slides.map((slide, index) => (
                <img
                  key={slide.id}
                  src={slide.image}
                  alt={slide.title}
                  className={`absolute inset-0 w-full h-full object-cover brightness-105 contrast-[1.03] transition-opacity duration-700 ease-in-out ${
                    index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
              {/* Glossy Glass Specular Corner Sheen + Bottom Contrast Scrim */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent pointer-events-none" />

              <span className="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/85 backdrop-blur-md border border-white/90 text-slate-900 shadow-sm">
                {active.tag}
              </span>

              <div className="absolute bottom-2.5 right-3 p-1.5 rounded-lg bg-white/85 backdrop-blur-md border border-white/90 text-teal-700 shadow-sm">
                <ZoomIn className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* 3. BOTTOM: Small Description Text + Buttons */}
          <div className="space-y-3.5 pt-0.5">
            <p className="m-hero-anim text-xs text-slate-700 leading-relaxed font-medium">
              UPVC & Aluminium Doors, Luxury Shower Enclosures, Smart LED Mirrors, and Honeycomb Systems crafted to perfection in Kolkata.
            </p>

            <div className="m-hero-anim flex items-center gap-2.5">
              <a
                href={`tel:${siteData.contact.phone}`}
                className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-xl font-extrabold text-xs text-white bg-gradient-to-r from-teal-600 to-cyan-600 shadow-lg shadow-teal-600/25 active:scale-95 transition-transform"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>

              <Link
                to="/services"
                className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-xl font-bold text-xs text-slate-800 bg-white/90 border border-slate-200 shadow-sm active:scale-95 transition-transform"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default CinematicHero;
