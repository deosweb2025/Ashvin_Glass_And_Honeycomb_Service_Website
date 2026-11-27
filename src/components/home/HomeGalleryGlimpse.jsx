import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ZoomIn, Eye } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteData } from '../../data/siteData';
import { useLightbox } from '../../context/LightboxContext';

gsap.registerPlugin(ScrollTrigger);

const featuredProjects = [
  {
    id: 'fg-1',
    src: '/images/hero-2.jpg',
    title: 'Organic Backlit LED Mirror & Shower Enclosure',
    category: 'Shower & LED Mirror',
    span: 'md:col-span-2 md:row-span-2 min-h-[260px] md:min-h-[420px]',
  },
  {
    id: 'fg-2',
    src: '/images/header-4.jpg',
    title: 'Seafoam-Teal Frameless Spider-Fitting Enclosure',
    category: 'Shower Enclosure',
    span: 'min-h-[200px]',
  },
  {
    id: 'fg-3',
    src: '/images/pic1 (40).jpeg',
    title: 'Designer Cloud-Shape Backlit LED Vanity Mirror',
    category: 'LED Mirrors',
    span: 'min-h-[200px]',
  },
  {
    id: 'fg-4',
    src: '/images/hero-1.jpg',
    title: 'LED-Lit Black-Framed Architectural Glass Cabinetry',
    category: 'Glass Works',
    span: 'min-h-[200px]',
  },
  {
    id: 'fg-5',
    src: '/images/header-5.jpg',
    title: 'Outdoor Frameless Glass Pavilion & Pergola',
    category: 'Architectural Glass',
    span: 'min-h-[200px]',
  },
  {
    id: 'fg-6',
    src: '/images/hero-4.jpg',
    title: 'Executive Acoustic Glass Partition & Double Doors',
    category: 'Glass Partitions',
    span: 'md:col-span-2 min-h-[220px]',
  },
  {
    id: 'fg-7',
    src: '/images/header-6.jpg',
    title: 'Neo-Angle Frameless Toughened Shower Cabin',
    category: 'Shower Enclosure',
    span: 'md:col-span-2 min-h-[220px]',
  },
];

const HomeGalleryGlimpse = () => {
  const { openLightbox } = useLightbox();
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.gallery-bento-anim', {
        y: 12,
        opacity: 0,
        duration: 0.38,
        stagger: 0.03,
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
    <section ref={sectionRef} className="relative py-20 lg:py-24 bg-white overflow-hidden border-b border-slate-200">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Clean Architectural Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3 text-teal-700 text-xs font-extrabold tracking-[0.2em] uppercase">
              <span className="w-7 h-[2px] bg-teal-600 inline-block" />
              <span>Visual Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-slate-900 tracking-tight leading-[1.15]">
              Real Installations &{' '}
              <span className="bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Project Showcase
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
              Explore finished architectural glass, shower enclosures, backlit LED mirrors, and custom glazing crafted across Kolkata.
            </p>
          </div>

          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-xs font-extrabold text-teal-700 hover:text-teal-800 uppercase tracking-[0.15em] group shrink-0"
          >
            <span>Full Gallery ({siteData.gallery.length} Photos)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>

        {/* Luxury Asymmetric Architectural Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
          {featuredProjects.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox({ type: 'image', src: item.src, title: item.title, category: item.category }, featuredProjects)}
              className={`gallery-bento-anim group relative p-[2px] rounded-[24px] service-border-spin shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_22px_50px_rgba(13,148,136,0.16)] transition-all duration-500 hover:-translate-y-1 cursor-pointer ${item.span}`}
            >
              <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-slate-100 glass-sheen">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover brightness-[1.03] transition-transform duration-700 group-hover:scale-106"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                {/* Frosted Category Pill */}
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/90 backdrop-blur-md text-teal-800 border border-white/80 shadow-xs">
                  {item.category}
                </span>

                {/* Subtle Hover Zoom Icon */}
                <div className="absolute top-3.5 right-3.5 p-2 rounded-xl bg-white/90 backdrop-blur-md text-teal-700 shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                  <ZoomIn className="w-4 h-4" />
                </div>

                {/* Clean Title */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-sm sm:text-base font-extrabold text-white line-clamp-1 group-hover:text-teal-200 transition-colors drop-shadow-sm">
                    {item.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/gallery"
            className="glass-sheen inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm text-white bg-gradient-to-r from-teal-600 via-teal-600 to-cyan-600 hover:brightness-110 shadow-lg shadow-teal-600/25 transition-all hover:scale-[1.02]"
          >
            <Eye className="w-4 h-4" />
            <span>Open Complete Project Gallery & Videos</span>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default HomeGalleryGlimpse;
