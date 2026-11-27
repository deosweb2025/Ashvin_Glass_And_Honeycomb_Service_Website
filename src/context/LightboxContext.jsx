import React, { createContext, useContext, useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Play, ZoomIn, Phone, ExternalLink } from 'lucide-react';
import { siteData } from '../data/siteData';

const LightboxContext = createContext({
  openLightbox: () => {},
  closeLightbox: () => {},
  isOpen: false,
  activeItem: null,
});

export const useLightbox = () => useContext(LightboxContext);

export const LightboxProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(null); // { type: 'image' | 'video', src: string, title: string, category?: string }
  const [mediaList, setMediaList] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (item, list = []) => {
    setActiveItem(item);
    setMediaList(list.length > 0 ? list : [item]);
    const idx = list.findIndex(m => (m.src || m.videoUrl) === (item.src || item.videoUrl));
    setCurrentIndex(idx >= 0 ? idx : 0);
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setIsOpen(false);
    setActiveItem(null);
    document.body.style.overflow = '';
  };

  // Ensure body scroll lock is released on browser Back/Forward navigation or unmount
  useEffect(() => {
    const handlePopState = () => {
      setIsOpen(false);
      setActiveItem(null);
      document.body.style.overflow = '';
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.body.style.overflow = '';
    };
  }, []);

  const handleNext = () => {
    if (mediaList.length <= 1) return;
    const nextIdx = (currentIndex + 1) % mediaList.length;
    setCurrentIndex(nextIdx);
    setActiveItem(mediaList[nextIdx]);
  };

  const handlePrev = () => {
    if (mediaList.length <= 1) return;
    const prevIdx = (currentIndex - 1 + mediaList.length) % mediaList.length;
    setCurrentIndex(prevIdx);
    setActiveItem(mediaList[prevIdx]);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, mediaList]);

  const isVideo = activeItem?.type === 'video' || (activeItem?.videoUrl != null);
  const mediaSrc = isVideo ? (activeItem?.videoUrl || activeItem?.src) : (activeItem?.src || activeItem?.image);

  return (
    <LightboxContext.Provider value={{ openLightbox, closeLightbox, isOpen, activeItem }}>
      {children}
      {isOpen && activeItem && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-2xl transition-all duration-300"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
        >
          {/* Box Screen Container */}
          <div 
            className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-slate-900/95 border border-teal-500/30 rounded-2xl overflow-hidden shadow-2xl shadow-teal-600/10 animated-glass-border"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Box Header Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-slate-950/80">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 text-xs font-semibold tracking-wider uppercase rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40">
                  {isVideo ? 'Video Showcase' : (activeItem.category || 'High-Resolution Visual')}
                </span>
                <h3 className="text-sm sm:text-base font-semibold text-slate-100 truncate max-w-xs sm:max-w-md">
                  {activeItem.title || 'Ashvin Glass & Honeycomb Project'}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`https://wa.me/${siteData.contact.whatsapp}?text=Hello%20Arjun%20Ji,%20I%20am%20inquiring%20about%20this%20work:%20${encodeURIComponent(activeItem.title || 'Work')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors"
                >
                  Inquire on WhatsApp
                </a>
                <button
                  onClick={closeLightbox}
                  className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                  aria-label="Close dialog"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Media Content Display */}
            <div className="relative flex-1 flex items-center justify-center p-2 sm:p-4 bg-black/60 min-h-[350px] max-h-[72vh] overflow-hidden">
              {isVideo ? (
                <video
                  src={mediaSrc}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[68vh] rounded-lg object-contain shadow-2xl"
                />
              ) : (
                <img
                  src={mediaSrc}
                  alt={activeItem.title || 'Glass & Honeycomb Service'}
                  className="max-w-full max-h-[68vh] rounded-lg object-contain select-none shadow-2xl transition-transform duration-300"
                />
              )}

              {/* Prev / Next navigation buttons */}
              {mediaList.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 hover:bg-teal-600 text-white hover:text-black border border-white/20 transition-all duration-200"
                    aria-label="Previous item"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 hover:bg-teal-600 text-white hover:text-black border border-white/20 transition-all duration-200"
                    aria-label="Next item"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Box Footer Information */}
            <div className="flex flex-col sm:flex-row items-center justify-between px-5 py-3 border-t border-white/10 bg-slate-950/90 text-xs text-slate-400 gap-2">
              <div className="flex items-center gap-3">
                <span className="text-teal-400 font-semibold">{siteData.company.name}</span>
                <span>•</span>
                <span>Kolkata, Garia</span>
              </div>
              <div className="flex items-center gap-4">
                <a 
                  href={`tel:${siteData.contact.phone}`} 
                  className="flex items-center gap-1.5 text-teal-400 hover:text-teal-300 font-semibold"
                >
                  <Phone className="w-3.5 h-3.5" /> Call: {siteData.contact.displayPhone}
                </a>
                {mediaList.length > 1 && (
                  <span className="text-slate-500">
                    {currentIndex + 1} of {mediaList.length}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
};
