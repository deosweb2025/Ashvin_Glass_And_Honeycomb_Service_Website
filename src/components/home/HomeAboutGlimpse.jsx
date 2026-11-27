import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, MapPin, ArrowRight } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteData } from '../../data/siteData';
import { useLightbox } from '../../context/LightboxContext';

gsap.registerPlugin(ScrollTrigger);

const StatCard3D = ({ stat }) => {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 260, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 260, damping: 20 });
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), { stiffness: 260, damping: 20 });
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), { stiffness: 260, damping: 20 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ y: -4, scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        className="group relative h-full p-5 rounded-2xl bg-gradient-to-br from-white via-white to-teal-50/60 border border-slate-200/90 border-b-[5px] border-b-teal-500/40 shadow-[0_14px_28px_-6px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] hover:shadow-[0_24px_45px_-8px_rgba(13,148,136,0.22)] hover:border-teal-400/70 overflow-hidden cursor-default"
      >
        {/* Left 3D Glass Bevel Accent */}
        <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-teal-500 via-cyan-500 to-teal-600 opacity-85 group-hover:opacity-100 transition-opacity" />

        {/* Dynamic Specular Glare */}
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.75) 0%, rgba(204,251,241,0.2) 35%, transparent 70%)`
            ),
          }}
        />

        {/* 3D Pop-out Content Layer */}
        <div style={{ transform: 'translateZ(22px)' }} className="relative pl-2.5">
          <div className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-teal-700 to-cyan-600 bg-clip-text text-transparent drop-shadow-2xs">
            {stat.value}
          </div>
          <div className="text-xs sm:text-sm font-extrabold text-slate-900 mt-1">
            {stat.label}
          </div>
          <div className="text-[11px] text-slate-600 mt-0.5 font-medium">
            {stat.desc}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const HomeAboutGlimpse = () => {
  const { openLightbox } = useLightbox();
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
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
    <section ref={sectionRef} className="relative py-16 lg:py-24 bg-white overflow-hidden border-b border-slate-200/80 hero-gloss-sweep">
      {/* Mobile: Clean Luminous Silk-Glacier Backdrop (No Stripes) */}
      <div className="md:hidden absolute inset-0 z-0 bg-gradient-to-b from-[#f4f8fa] via-white to-[#eef6f8] pointer-events-none" />

      {/* Desktop: Animated Architectural Frosted Glass & Light-Refraction Texture Background */}
      <div className="hidden md:block absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="/images/mobile-glass-bg.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-85 animate-mobile-glass-bg"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/55 via-white/30 to-white/65" />
      </div>

      {/* Subtle Ambient Architectural Light Orbs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-teal-300/15 rounded-full blur-3xl pointer-events-none animate-orb-slow" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-300/15 rounded-full blur-3xl pointer-events-none animate-orb-slow" style={{ animationDelay: '3s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Interactive 3D Architectural Glass Specification Plaques */}
        <div className="about-reveal grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-14">
          {siteData.stats.map((stat, i) => (
            <StatCard3D key={i} stat={stat} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Clean Unobstructed Luxury Editorial Photo Composition */}
          <div className="about-reveal lg:col-span-5">
            <div className="relative">
              <div
                onClick={() => openLightbox({ type: 'image', src: '/images/pic1 (13).jpeg', title: 'Luxury Shower Enclosure & LED Vanity Mirror', category: 'Shower Enclosure' })}
                className="group relative z-10 rounded-3xl overflow-hidden border border-slate-200 shadow-[0_20px_50px_rgba(15,23,42,0.1)] animated-glass-border glass-sheen cursor-pointer"
              >
                <img
                  src="/images/pic1 (13).jpeg"
                  alt="Luxury Frameless Shower Enclosure & LED Vanity Mirror"
                  className="w-full h-80 sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Overlapping Secondary Photo (Anchored to Main Photo Wrapper) */}
              <div 
                onClick={() => openLightbox({ type: 'image', src: '/images/pic1 (40).jpeg', title: 'Organic Backlit Smart LED Vanity Mirror', category: 'LED Mirrors' })}
                className="group absolute -bottom-6 -right-3 sm:-right-7 w-44 sm:w-56 rounded-2xl overflow-hidden ring-4 ring-white border border-teal-200 shadow-2xl z-20 cursor-pointer hidden sm:block hover:scale-105 transition-transform duration-300"
              >
                <img
                  src="/images/pic1 (40).jpeg"
                  alt="Organic Backlit Smart LED Vanity Mirror"
                  className="w-full h-32 sm:h-40 object-cover"
                />
              </div>
            </div>

            {/* Clean Caption Positioned Completely Clear Below Both Photos */}
            <div className="mt-5 sm:mt-10 flex items-center gap-2.5 text-xs text-slate-600 font-semibold">
              <span className="w-5 h-[2px] bg-teal-600 inline-block shrink-0" />
              <span>Luxury Shower Enclosures & Backlit LED Mirrors — Installed in Kolkata</span>
            </div>
          </div>

          {/* Right: Editorial Story & Value Proposition */}
          <div className="about-reveal lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-3 text-teal-700 text-xs font-extrabold tracking-[0.2em] uppercase">
              <span className="w-7 h-[2px] bg-teal-600 inline-block" />
              <span>About Ashvin Glass & Honeycomb</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-slate-900 tracking-tight leading-[1.15]">
              Mastering the Art of{' '}
              <span className="bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Glass, UPVC & Honeycomb
              </span>{' '}
              in Kolkata
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              Founded and led by <strong className="text-slate-900">{siteData.company.founder}</strong>, {siteData.company.name} is dedicated to providing superior structural glazing, soundproof UPVC/aluminium systems, bespoke shower cubicles, illuminated LED mirrors, and modern retractable honeycomb mosquito barriers.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 space-y-2 shadow-xs hover:shadow-md hover:border-teal-300 transition-all duration-300">
                <div className="flex items-center gap-2.5 text-teal-800 font-bold text-sm">
                  <div className="p-2 rounded-lg bg-teal-50 text-teal-700 border border-teal-200">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span>Grade-A Safety Standard</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Certified 8mm to 12mm toughened glass with high-tensile SS-304 hardware.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 space-y-2 shadow-xs hover:shadow-md hover:border-teal-300 transition-all duration-300">
                <div className="flex items-center gap-2.5 text-teal-800 font-bold text-sm">
                  <div className="p-2 rounded-lg bg-teal-50 text-teal-700 border border-teal-200">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span>Garia, Kolkata Presence</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Located at 36 Gostatala, Tripti Kamal (3rd Floor) with on-site measurement service.
                </p>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <Link
                to="/about"
                className="glass-sheen inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-teal-600 via-teal-600 to-cyan-600 hover:brightness-110 shadow-lg shadow-teal-600/25 transition-all hover:scale-[1.02]"
              >
                <span>Read Full Company Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HomeAboutGlimpse;
