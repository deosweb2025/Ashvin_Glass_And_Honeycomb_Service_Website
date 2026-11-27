import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PageHeader from '../components/common/PageHeader';
import { siteData } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

const serviceOptions = [
  'Shower Enclosure',
  'UPVC & Aluminium Doors/Windows',
  'LED Mirrors',
  'Honeycomb Partitions',
  'Mosquito Nets',
  'Polycarbonate Sliding',
  'Custom Glass & Mirror Work',
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Shower Enclosure',
    location: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [waDraftUrl, setWaDraftUrl] = useState('');
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-page-anim', {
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

  const handleSubmit = (e) => {
    e.preventDefault();
    const waText = `*Inquiry from Ashvin Glass Website*\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Service:* ${formData.service}\n*Location:* ${formData.location || 'Kolkata'}\n*Message:* ${formData.message || 'I would like to inquire about this service.'}`;
    const waUrl = `https://wa.me/${siteData.contact.whatsapp}?text=${encodeURIComponent(waText)}`;
    
    setWaDraftUrl(waUrl);
    setSubmitted(true);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-[#f4f8fa] text-slate-900 min-h-screen">
      {/* 1. Page Header */}
      <PageHeader
        badge="Direct Consultation & Estimation"
        title="Contact Ashvin Glass & Honeycomb Service"
        subtitle="Speak directly with founder Arjun Chakraborty for site measurements, quotes, and glass installations."
        variant="contact"
      />

      {/* 2. Luxury Consultation & Form Section */}
      <section ref={sectionRef} className="relative py-20 lg:py-24 services-glass-bg overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-teal-300/15 rounded-full blur-[120px] pointer-events-none animate-orb-slow" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-300/15 rounded-full blur-[120px] pointer-events-none animate-orb-slow" style={{ animationDelay: '3s' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            {/* Left Column: Direct Contact Plaques */}
            <div className="contact-page-anim lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-teal-700 text-xs font-extrabold tracking-[0.2em] uppercase">
                  <span className="w-7 h-[2px] bg-teal-600 inline-block" />
                  <span>Direct Contact Person</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  {siteData.company.founder}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  Available for architectural glass, UPVC & aluminium framing, shower enclosures, LED mirrors, and honeycomb mosquito netting consultations across Kolkata.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-3.5">
                {/* Phone */}
                <a
                  href={`tel:${siteData.contact.phone}`}
                  className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 hover:border-teal-400 transition-all duration-300 group shadow-xs hover:shadow-lg hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 flex items-center justify-center text-white shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider block">Phone / Mobile</span>
                      <span className="text-base font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors">
                        +91 {siteData.contact.phone}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-teal-600 transition-colors shrink-0" />
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${siteData.contact.whatsapp}?text=${encodeURIComponent(siteData.contact.whatsappDefaultMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 hover:border-emerald-500 transition-all duration-300 group shadow-xs hover:shadow-lg hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-emerald-500 flex items-center justify-center text-white shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider block">WhatsApp Chat</span>
                      <span className="text-base font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">
                        Instant Photo & Quote Chat
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors shrink-0" />
                </a>

                {/* Email */}
                <a
                  href={`mailto:${siteData.contact.email}`}
                  className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 hover:border-teal-400 transition-all duration-300 group shadow-xs hover:shadow-lg hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider block">Email Inquiry</span>
                      <span className="text-base font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors truncate block">
                        {siteData.contact.email}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-teal-600 transition-colors shrink-0" />
                </a>

                {/* Address & Hours */}
                <div className="p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xs space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider block">Workshop & Office Location</span>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed mt-0.5">
                        {siteData.location.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-3 border-t border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider block">Working Hours</span>
                      <p className="text-xs font-bold text-slate-900 mt-0.5">Mon - Sat: 9:00 AM - 8:30 PM</p>
                      <p className="text-xs text-slate-600 font-medium">Sunday: Site Visits Upon Appointment</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Luxury Prismatic-Border Inquiry Form */}
            <div className="contact-page-anim lg:col-span-7">
              <div className="p-[2px] rounded-[32px] service-border-spin shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
                <div className="p-7 sm:p-10 lg:p-11 rounded-[30px] bg-white/95 backdrop-blur-xl glass-sheen">
                  <div className="mb-7 space-y-2">
                    <div className="flex items-center gap-3 text-teal-700 text-[11px] font-extrabold tracking-[0.2em] uppercase">
                      <span className="w-6 h-[2px] bg-teal-600 inline-block" />
                      <span>Free Site Survey</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                      Request a Free Quote or Site Visit
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-medium">
                      Select your service and share your requirements. Arjun Chakraborty will respond promptly with estimates and measurement slots.
                    </p>
                  </div>

                  {submitted ? (
                    <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-300 text-center space-y-3">
                      <CheckCircle2 className="w-11 h-11 text-emerald-600 mx-auto" />
                      <h4 className="text-lg font-extrabold text-slate-900">Inquiry Drafted on WhatsApp</h4>
                      <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-md mx-auto">
                        Your details have been prepared in WhatsApp. Send the message directly to Arjun Chakraborty for immediate assistance.
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        {waDraftUrl && (
                          <a
                            href={waDraftUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500 transition-colors"
                          >
                            Open WhatsApp Directly
                          </a>
                        )}
                        <button
                          onClick={() => setSubmitted(false)}
                          className="px-5 py-2.5 rounded-xl bg-white border border-emerald-300 text-xs font-bold text-teal-800 hover:bg-teal-50 transition-colors cursor-pointer"
                        >
                          Send Another Inquiry
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Quick-Tap Service Chips */}
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-2">
                          Select Service *
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {serviceOptions.map((opt) => (
                            <button
                              type="button"
                              key={opt}
                              onClick={() => setFormData({ ...formData, service: opt })}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                formData.service === opt
                                  ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-sm shadow-teal-600/25'
                                  : 'bg-slate-100 text-slate-700 hover:bg-teal-50 hover:text-teal-800 border border-slate-200/80'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                            Your Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Subir Sen"
                            className="w-full px-4 py-3 rounded-xl bg-slate-50/90 border border-slate-300 text-slate-900 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:bg-white focus:outline-none transition-all"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                            Mobile Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="e.g. 98300XXXXX"
                            className="w-full px-4 py-3 rounded-xl bg-slate-50/90 border border-slate-300 text-slate-900 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:bg-white focus:outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                          Site Location / Area in Kolkata
                        </label>
                        <input
                          type="text"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          placeholder="e.g. Garia, Salt Lake, Jadavpur, New Town"
                          className="w-full px-4 py-3 rounded-xl bg-slate-50/90 border border-slate-300 text-slate-900 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:bg-white focus:outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                          Approximate Dimensions / Requirements Note
                        </label>
                        <textarea
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="e.g. Looking for a frameless L-shaped shower cabin 4x4 ft and 2 sliding UPVC bedroom windows..."
                          className="w-full px-4 py-3 rounded-xl bg-slate-50/90 border border-slate-300 text-slate-900 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:bg-white focus:outline-none transition-all resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="glass-sheen w-full py-4 rounded-xl font-extrabold text-sm text-white bg-gradient-to-r from-teal-600 via-teal-600 to-cyan-600 hover:brightness-110 shadow-xl shadow-teal-600/25 transition-all hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Send className="w-4 h-4 text-white" />
                        <span>Send Inquiry to Arjun Chakraborty</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* 3. Framed Architectural Map Showcase */}
          <div className="contact-page-anim mt-16 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center gap-3 text-teal-700 text-xs font-extrabold tracking-[0.2em] uppercase">
                  <span className="w-7 h-[2px] bg-teal-600 inline-block" />
                  <span>Workshop & Showroom</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Visit Us in Garia, Kolkata
                </h3>
              </div>
              <a
                href={siteData.location.mapDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-teal-700 hover:text-teal-800 uppercase tracking-wider"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="p-[2px] rounded-[30px] service-border-spin shadow-xl">
              <div className="rounded-[28px] overflow-hidden bg-slate-100 aspect-[16/9] md:aspect-[21/9] w-full relative">
                <iframe
                  title="Ashvin Glass & Honeycomb Service Garia Kolkata Google Maps"
                  src={siteData.location.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
                <div className="absolute bottom-4 left-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 text-xs hidden sm:block shadow-lg max-w-sm">
                  <p className="font-extrabold text-slate-900">{siteData.company.name}</p>
                  <p className="text-slate-600 font-medium mt-0.5">{siteData.location.shortAddress}</p>
                  <a
                    href={siteData.location.mapDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-700 font-extrabold hover:text-teal-800 mt-1.5 inline-flex items-center gap-1"
                  >
                    <span>Get Directions</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Contact;
