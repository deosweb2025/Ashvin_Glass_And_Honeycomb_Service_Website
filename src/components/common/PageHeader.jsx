import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Phone, MapPin } from 'lucide-react';
import gsap from 'gsap';
import { siteData } from '../../data/siteData';

/**
 * Distinct, Image-Backed Page Headers for About, Services, Gallery, and Contact.
 * Each page has its own dedicated architectural photo, distinct typography & text layout,
 * and unique animated lower border.
 */
const PageHeader = ({
  title,
  subtitle,
  badge,
  variant = 'about',
}) => {
  const headerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !headerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.ph-anim', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, headerRef);

    return () => ctx.revert();
  }, [variant]);

  const configs = {
    about: {
      pageName: 'About',
      indexNum: '01',
      image: '/images/header-3.jpg',
      imgPosition: 'object-[50%_40%] md:object-center',
      scrim: 'bg-gradient-to-t from-slate-950/80 via-slate-950/45 to-slate-950/35 md:bg-gradient-to-r md:from-slate-950/80 md:via-slate-950/45 md:to-transparent',
      borderStyle: (
        <div className="relative w-full h-5 flex items-center justify-center overflow-hidden bg-white/80 backdrop-blur-sm">
          <div className="absolute inset-x-0 h-[1px] bg-slate-200" />
          <div className="absolute inset-x-8 h-[2px] bg-gradient-to-r from-transparent via-teal-500/70 to-transparent" />
          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-1/3 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent border-light-sweep" />
          <div className="relative z-10 w-3.5 h-3.5 bg-gradient-to-br from-teal-500 to-cyan-500 border-2 border-white border-diamond-spin" />
        </div>
      ),
    },
    services: {
      pageName: 'Services',
      indexNum: '02',
      image: '/images/header-4.jpg',
      imgPosition: 'object-[50%_42%] md:object-center',
      scrim: 'bg-gradient-to-b from-slate-950/65 via-slate-950/50 to-slate-950/75',
      borderStyle: (
        <div className="relative w-full py-2 flex items-center justify-between px-4 sm:px-6 bg-white/95 backdrop-blur-md border-t border-teal-200 overflow-hidden">
          <div className="relative h-[2px] flex-1 bg-teal-100 overflow-hidden rounded-full">
            <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-teal-500 to-transparent border-light-sweep" />
          </div>
          <div className="flex items-center gap-2 sm:gap-2.5 px-3 sm:px-5 text-[9px] sm:text-[10px] uppercase tracking-widest text-teal-800 font-black shrink-0">
            <span className="animate-pulse text-teal-600 text-xs">⬡</span>
            <span>Precision Architectural Systems</span>
            <span className="animate-pulse text-cyan-600 text-xs">⬡</span>
          </div>
          <div className="relative h-[2px] flex-1 bg-teal-100 overflow-hidden rounded-full">
            <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-cyan-500 to-transparent border-light-sweep" />
          </div>
        </div>
      ),
    },
    gallery: {
      pageName: 'Gallery',
      indexNum: '03',
      image: '/images/header-2.jpg',
      imgPosition: 'object-[50%_38%] md:object-center',
      scrim: 'bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-slate-950/35 md:bg-gradient-to-l md:from-slate-950/85 md:via-slate-950/45 md:to-transparent',
      borderStyle: (
        <div className="relative w-full h-2.5 bg-white overflow-hidden">
          <div className="w-full h-[3px] bg-gradient-to-r from-cyan-400 via-teal-500 to-amber-500 border-gradient-flow shadow-sm" />
          <div className="absolute top-0 left-0 w-40 h-[3px] bg-white/80 blur-[1px] border-light-sweep" />
        </div>
      ),
    },
    contact: {
      pageName: 'Contact',
      indexNum: '04',
      image: '/images/header-5.jpg',
      imgPosition: 'object-[50%_45%] md:object-center',
      scrim: 'bg-gradient-to-t from-slate-950/85 via-slate-950/55 to-slate-950/35 md:bg-gradient-to-r md:from-slate-950/85 md:via-slate-950/55 md:to-slate-950/30',
      borderStyle: (
        <div className="relative w-full h-4 flex items-center justify-center bg-white overflow-hidden">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-teal-300 to-transparent" />
          <div className="absolute h-[3px] bg-gradient-to-r from-teal-500 via-cyan-400 to-teal-600 rounded-full shadow-[0_0_12px_rgba(13,148,136,0.65)] border-laser-pulse" />
        </div>
      ),
    },
  };

  const current = configs[variant] || configs.about;

  return (
    <div ref={headerRef} className="relative pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
      {/* Single Fixed Enhanced Architectural Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={current.image}
          alt={title}
          className={`w-full h-full object-cover ${current.imgPosition}`}
        />
        <div className={`absolute inset-0 ${current.scrim}`} />
      </div>

      {/* Distinct Typography & Text Layout per Page */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. ABOUT: Left Editorial with Vertical Teal Accent Bar */}
        {variant === 'about' && (
          <div className="border-l-4 border-teal-400 pl-4 sm:pl-6 max-w-3xl space-y-3">
            <div className="ph-anim flex items-center gap-2 text-xs font-bold text-slate-300">
              <Link to="/" className="hover:text-teal-300 transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-teal-300">{current.pageName}</span>
              {badge && (
                <>
                  <span className="text-slate-500">•</span>
                  <span className="uppercase tracking-[0.2em] text-[10px] text-cyan-200">{badge}</span>
                </>
              )}
            </div>

            <h1 className="ph-anim text-2xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight leading-[1.12] text-white drop-shadow-md">
              {title}
            </h1>

            {subtitle && (
              <p className="ph-anim text-xs sm:text-base lg:text-lg leading-relaxed font-medium text-slate-100/95 max-w-2xl">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* 2. SERVICES: Centered Gradient Display Typography + Flanking Divider Lines */}
        {variant === 'services' && (
          <div className="text-center max-w-4xl mx-auto space-y-3.5">
            <div className="ph-anim flex items-center justify-center gap-1.5 text-xs font-bold text-slate-300">
              <Link to="/" className="hover:text-teal-300 transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-teal-300">{current.pageName}</span>
            </div>

            {badge && (
              <div className="ph-anim inline-flex items-center gap-3 text-[10px] sm:text-[11px] font-extrabold tracking-[0.25em] uppercase text-cyan-200">
                <span className="w-8 h-[1px] bg-cyan-300/70" />
                <span>{badge}</span>
                <span className="w-8 h-[1px] bg-cyan-300/70" />
              </div>
            )}

            <h1 className="ph-anim text-2xl sm:text-5xl lg:text-[3.35rem] font-black tracking-tight leading-[1.1] bg-gradient-to-r from-white via-teal-100 to-cyan-200 bg-clip-text text-transparent drop-shadow-md">
              {title}
            </h1>

            {subtitle && (
              <p className="ph-anim text-xs sm:text-base lg:text-lg leading-relaxed font-medium text-slate-100/95 max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* 3. GALLERY: Right-Anchored Studio Layout with Right Vertical Accent Bar */}
        {variant === 'gallery' && (
          <div className="border-l-4 md:border-l-0 md:border-r-4 border-cyan-400 pl-4 md:pl-0 md:pr-6 max-w-3xl md:ml-auto space-y-3 text-left md:text-right">
            <div className="ph-anim flex items-center md:justify-end gap-2 text-xs font-bold text-slate-300">
              <Link to="/" className="hover:text-teal-300 transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-cyan-300">{current.pageName}</span>
              {badge && (
                <>
                  <span className="text-slate-500">•</span>
                  <span className="uppercase tracking-[0.2em] text-[10px] text-teal-200">{badge}</span>
                </>
              )}
            </div>

            <h1 className="ph-anim text-2xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight leading-[1.12] text-white drop-shadow-md">
              {title}
            </h1>

            {subtitle && (
              <p className="ph-anim text-xs sm:text-base lg:text-lg leading-relaxed font-medium text-slate-100/95 max-w-2xl md:ml-auto">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* 4. CONTACT: Split Header (Left Title + Right Direct Coordinates Strip) */}
        {variant === 'contact' && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="ph-anim flex items-center gap-2 text-xs font-bold text-slate-300">
                <Link to="/" className="hover:text-teal-300 transition-colors">Home</Link>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                <span className="text-teal-300">{current.pageName}</span>
              </div>

              {badge && (
                <div className="ph-anim flex items-center gap-2.5 text-[10px] sm:text-[11px] font-extrabold tracking-[0.22em] uppercase text-teal-300">
                  <span className="w-6 h-[2px] bg-teal-300 inline-block" />
                  <span>{badge}</span>
                </div>
              )}

              <h1 className="ph-anim text-2xl sm:text-5xl font-black tracking-tight leading-[1.12] text-white drop-shadow-md">
                {title}
              </h1>

              {subtitle && (
                <p className="ph-anim text-xs sm:text-base leading-relaxed font-medium text-slate-100/95">
                  {subtitle}
                </p>
              )}
            </div>

            {/* Right Quick-Coordinates Architectural Strip */}
            <div className="ph-anim flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 text-xs text-white border-l-2 border-teal-400/70 pl-4 py-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-teal-300 shrink-0" />
                <span className="font-semibold text-slate-100">Garia, Kolkata — 700084</span>
              </div>
              <a href={`tel:${siteData.contact.phone}`} className="flex items-center gap-2 hover:text-teal-300 transition-colors">
                <Phone className="w-4 h-4 text-cyan-300 shrink-0" />
                <span className="font-bold">{siteData.contact.displayPhone}</span>
              </a>
            </div>
          </div>
        )}

      </div>

      {/* Unique Animated Page-Specific Lower Border */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        {current.borderStyle}
      </div>
    </div>
  );
};

export default PageHeader;
