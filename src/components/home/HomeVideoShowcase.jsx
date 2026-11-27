import React, { useEffect, useRef } from 'react';
import { Play, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteData } from '../../data/siteData';
import { useLightbox } from '../../context/LightboxContext';

gsap.registerPlugin(ScrollTrigger);

const HomeVideoShowcase = () => {
  const { openLightbox } = useLightbox();
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.video-card-anim', {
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
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-24 bg-gradient-to-br from-[#091c22] via-[#0d2a33] to-[#091c22] text-white overflow-hidden border-y border-teal-500/25"
    >
      {/* Subtle Ambient Architectural Light Orbs */}
      <div className="absolute -top-20 left-10 w-80 h-80 bg-teal-400/15 rounded-full blur-[120px] pointer-events-none animate-orb-slow" />
      <div className="absolute -bottom-20 right-10 w-80 h-80 bg-cyan-400/15 rounded-full blur-[120px] pointer-events-none animate-orb-slow" style={{ animationDelay: '3s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Clean Architectural Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-3 text-teal-300 text-xs font-extrabold tracking-[0.2em] uppercase">
            <span className="w-7 h-[2px] bg-teal-400 inline-block" />
            <span>Real Site Demonstration Videos</span>
            <span className="w-7 h-[2px] bg-teal-400 inline-block" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-white tracking-tight leading-[1.15]">
            Watch Our{' '}
            <span className="bg-gradient-to-r from-teal-200 via-cyan-200 to-teal-400 bg-clip-text text-transparent">
              Live Craftsmanship
            </span>{' '}
            in Action
          </h2>

          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
            Click any video below to watch our polycarbonate sliding systems, honeycomb partitions, and smooth mosquito net mechanics in full high-definition.
          </p>
        </div>

        {/* Luxury Rotating Prismatic-Border Video Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {siteData.videos.map((vid) => (
            <div
              key={vid.id}
              onClick={() => openLightbox({ type: 'video', videoUrl: vid.videoUrl, title: vid.title, category: vid.tag }, siteData.videos)}
              className="video-card-anim group p-[2px] rounded-[26px] service-border-spin shadow-[0_18px_45px_rgba(0,0,0,0.35)] hover:shadow-[0_24px_60px_rgba(20,184,166,0.28)] cursor-pointer transition-all duration-500 hover:-translate-y-2"
            >
              <div className="h-full rounded-[24px] overflow-hidden bg-[#0c232b]/95 backdrop-blur-xl flex flex-col justify-between glass-sheen">
                <div>
                  {/* Live Video Frame Preview */}
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                    <video
                      src={`${vid.videoUrl}#t=0.5`}
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106 opacity-90 group-hover:opacity-100 pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#091c22]/85 via-transparent to-transparent" />

                    {/* Glossy Frosted-Rim Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 text-slate-950 ring-4 ring-white/30 shadow-2xl group-hover:scale-115 transition-transform duration-300">
                        <span className="absolute inset-0 rounded-full bg-teal-300 opacity-50 animate-ping" />
                        <Play className="w-6 h-6 fill-slate-950 relative z-10 translate-x-0.5" />
                      </div>
                    </div>

                    {/* Frosted Category Pill */}
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/90 backdrop-blur-md text-teal-900 border border-white/80 shadow-xs">
                      {vid.tag}
                    </span>
                  </div>

                  {/* Video Info */}
                  <div className="p-6 pb-4 space-y-2">
                    <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-teal-300 transition-colors leading-snug">
                      {vid.title}
                    </h3>
                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed font-medium">
                      {vid.description}
                    </p>
                  </div>
                </div>

                {/* Clean Dark-Glass Card Footer */}
                <div className="px-6 py-3.5 bg-[#08171c]/80 border-t border-white/10 flex items-center justify-between text-xs font-extrabold text-teal-300">
                  <span>Watch Demonstration</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HomeVideoShowcase;
