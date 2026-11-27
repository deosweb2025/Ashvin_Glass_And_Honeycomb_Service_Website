import React, { useState } from 'react';
import { Play, ZoomIn, Plus } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { siteData } from '../data/siteData';
import { useLightbox } from '../context/LightboxContext';

const ITEMS_PER_BATCH = 16;

const Gallery = () => {
  const { openLightbox } = useLightbox();
  const [activeFilter, setActiveFilter] = useState('All');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_BATCH);

  const categories = [
    'All',
    'Shower Enclosure',
    'LED Mirrors',
    'UPVC & Aluminium',
    'Honeycomb & Nets',
    'Polycarbonate & Glass',
    'Glass Works',
    'Videos',
  ];

  const handleFilterChange = (cat) => {
    setActiveFilter(cat);
    setVisibleCount(ITEMS_PER_BATCH);
  };

  const filteredGallery = siteData.gallery.filter((item) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Videos') return false;
    return item.category === activeFilter;
  });

  const visibleGallery = filteredGallery.slice(0, visibleCount);
  const hasMore = visibleCount < filteredGallery.length;
  const remainingCount = filteredGallery.length - visibleCount;
  const showVideos = activeFilter === 'All' || activeFilter === 'Videos';

  return (
    <div className="bg-[#f4f8fa] text-slate-900 min-h-screen">
      {/* 1. Page Header */}
      <PageHeader
        badge="Project Photography & Videos"
        title="Authentic Project Gallery & Live Demos"
        subtitle="Click any photo or video to view in an immersive high-definition Box Screen modal."
        variant="gallery"
      />

      {/* 2. Sleek Glass Filter Bar */}
      <section className="py-5 bg-white/90 border-b border-slate-200/80 sticky top-[68px] z-30 backdrop-blur-xl shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleFilterChange(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold tracking-wide transition-all duration-200 shrink-0 cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md shadow-teal-600/25'
                    : 'bg-slate-100/90 text-slate-700 hover:text-teal-800 hover:bg-teal-50 border border-slate-200/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Luxury Media Showcase */}
      <section className="py-16 services-glass-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Videos Section */}
          {showVideos && (
            <div className="mb-16">
              <div className="mb-8 space-y-2">
                <div className="flex items-center gap-3 text-teal-700 text-xs font-extrabold tracking-[0.2em] uppercase">
                  <span className="w-7 h-[2px] bg-teal-600 inline-block" />
                  <span>Video Showcase</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Live Site Demonstrations
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {siteData.videos.map((vid) => (
                  <div
                    key={vid.id}
                    onClick={() => openLightbox({ type: 'video', videoUrl: vid.videoUrl, title: vid.title, category: vid.tag }, siteData.videos)}
                    className="group p-[2px] rounded-[24px] service-border-spin shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_22px_50px_rgba(13,148,136,0.16)] cursor-pointer transition-all duration-500 hover:-translate-y-1.5"
                  >
                    <div className="rounded-[22px] overflow-hidden bg-white h-full flex flex-col glass-sheen">
                      <div className="aspect-video w-full overflow-hidden bg-slate-900 relative">
                        <video
                          src={`${vid.videoUrl}#t=0.5`}
                          muted
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100 pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                        
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="relative w-13 h-13 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-xl group-hover:scale-115 transition-transform">
                            <span className="absolute inset-0 rounded-full bg-teal-400 opacity-50 animate-ping" />
                            <Play className="w-5 h-5 fill-white translate-x-0.5 relative z-10" />
                          </div>
                        </div>

                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/95 text-teal-900 shadow-xs">
                          {vid.tag}
                        </span>
                      </div>

                      <div className="p-5 bg-white flex-1">
                        <h3 className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors">
                          {vid.title}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2 mt-1.5 leading-relaxed font-medium">
                          {vid.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Photos Grid with Load More Pagination */}
          {activeFilter !== 'Videos' && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-teal-700 text-xs font-extrabold tracking-[0.2em] uppercase">
                    <span className="w-7 h-[2px] bg-teal-600 inline-block" />
                    <span>Project Archive</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    {activeFilter === 'All' ? 'Completed Installations' : `${activeFilter} Showcase`}
                  </h2>
                </div>
                <span className="text-xs text-slate-600 font-bold bg-white/90 px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs">
                  Showing {visibleGallery.length} of {filteredGallery.length} Photos
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                {visibleGallery.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => openLightbox({ type: 'image', src: item.src, title: item.title, category: item.category }, filteredGallery)}
                    className="group p-[2px] rounded-[22px] service-border-spin shadow-[0_8px_25px_rgba(15,23,42,0.05)] hover:shadow-[0_20px_45px_rgba(13,148,136,0.16)] cursor-pointer transition-all duration-500 hover:-translate-y-1.5"
                  >
                    <div className="relative rounded-[20px] overflow-hidden aspect-[4/3] bg-slate-100 glass-sheen">
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover brightness-[1.02] transition-transform duration-700 group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent opacity-75 group-hover:opacity-95 transition-opacity" />

                      {/* Frosted Category Pill */}
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-white/90 text-teal-800 border border-white/80 backdrop-blur-md shadow-2xs">
                        {item.category}
                      </span>

                      {/* Subtle Hover Zoom Icon */}
                      <div className="absolute top-3 right-3 p-1.5 rounded-xl bg-white/90 backdrop-blur-md text-teal-700 shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </div>

                      {/* Clean Title */}
                      <div className="absolute bottom-3.5 left-3.5 right-3.5">
                        <p className="text-xs sm:text-sm font-extrabold text-white line-clamp-1 group-hover:text-teal-200 transition-colors drop-shadow-xs">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Load More Button & Progress Bar */}
              {hasMore && (
                <div className="mt-14 flex flex-col items-center gap-4">
                  <div className="w-56 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-teal-600 to-cyan-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.round((visibleGallery.length / filteredGallery.length) * 100)}%` }}
                    />
                  </div>

                  <button
                    onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_BATCH)}
                    className="glass-sheen inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm text-white bg-gradient-to-r from-teal-600 via-teal-600 to-cyan-600 hover:brightness-110 shadow-lg shadow-teal-600/25 transition-all hover:scale-[1.03] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>
                      Load More Photos ({Math.min(ITEMS_PER_BATCH, remainingCount)} More)
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </section>
    </div>
  );
};

export default Gallery;
