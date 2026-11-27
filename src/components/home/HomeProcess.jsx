import React, { useEffect, useRef } from 'react';
import { Compass, Layers, Wrench, ShieldCheck } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteData } from '../../data/siteData';

gsap.registerPlugin(ScrollTrigger);

const stepIcons = [Compass, Layers, Wrench, ShieldCheck];

const HomeProcess = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.process-step-anim', {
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
      className="relative py-20 lg:py-24 bg-gradient-to-br from-[#e3f1f4] via-[#eaf5f7] to-[#dfeff3] overflow-hidden border-b border-teal-200/70"
    >
      {/* Subtle Ambient Light Orbs */}
      <div className="absolute -top-20 right-10 w-80 h-80 bg-teal-400/15 rounded-full blur-[110px] pointer-events-none animate-orb-slow" />
      <div className="absolute -bottom-20 left-10 w-80 h-80 bg-cyan-400/15 rounded-full blur-[110px] pointer-events-none animate-orb-slow" style={{ animationDelay: '3s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Clean Architectural Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-3 text-teal-700 text-xs font-extrabold tracking-[0.2em] uppercase">
            <span className="w-7 h-[2px] bg-teal-600 inline-block" />
            <span>How We Work</span>
            <span className="w-7 h-[2px] bg-teal-600 inline-block" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-slate-900 tracking-tight leading-[1.15]">
            Our 4-Step{' '}
            <span className="bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Precision Engineering
            </span>{' '}
            Process
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
            From preliminary site laser survey to final silicone sealing, we guarantee zero millimeter errors and spotless installation.
          </p>
        </div>

        {/* Connected Architectural Process Grid */}
        <div className="relative">
          {/* Desktop Horizontal Connecting Line */}
          <div className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-teal-200 via-cyan-400/60 to-teal-200 z-0" />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {siteData.process.map((step, idx) => {
              const IconComponent = stepIcons[idx] || Compass;

              return (
                <div
                  key={step.step}
                  className="process-step-anim group p-[2px] rounded-[26px] service-border-spin shadow-[0_10px_30px_rgba(15,23,42,0.05)] hover:shadow-[0_22px_50px_rgba(13,148,136,0.16)] transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="relative h-full p-6 sm:p-7 rounded-[24px] bg-white/95 backdrop-blur-md flex flex-col justify-between glass-sheen">
                    <div>
                      {/* Architectural Icon Node + Subtle Step Label */}
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-600 text-white flex items-center justify-center shadow-lg shadow-teal-600/25 group-hover:scale-110 transition-transform duration-300">
                          <IconComponent className="w-5 h-5" />
                        </div>

                        <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-teal-700/70 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-100">
                          Phase {step.step}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors leading-snug mb-2.5">
                        {step.title}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed font-medium">
                        {step.desc}
                      </p>
                    </div>

                    {/* Subtle Bottom Accent Bar */}
                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2">
                      <span className="w-8 h-[2px] bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full group-hover:w-14 transition-all duration-300" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-teal-700 transition-colors">
                        Ashvin Standard
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default HomeProcess;
