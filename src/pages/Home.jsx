import React from 'react';
import CinematicHero from '../components/home/CinematicHero';
import HomeAboutGlimpse from '../components/home/HomeAboutGlimpse';
import HomeServicesGlimpse from '../components/home/HomeServicesGlimpse';
import HomeVideoShowcase from '../components/home/HomeVideoShowcase';
import HomeGalleryGlimpse from '../components/home/HomeGalleryGlimpse';
import HomeProcess from '../components/home/HomeProcess';
import HomeContactGlimpse from '../components/home/HomeContactGlimpse';

const Home = () => {
  return (
    <main className="relative">
      {/* 1. Cinematic 3-sec Auto-cycle Hero */}
      <CinematicHero />

      {/* 2. About Glimpse */}
      <HomeAboutGlimpse />

      {/* 3. Services Glimpse with glowing borders & 3D tilt */}
      <HomeServicesGlimpse />

      {/* 4. Real Site Video Showcase with Box Screen modal */}
      <HomeVideoShowcase />

      {/* 5. Process & Engineering Workflow */}
      <HomeProcess />

      {/* 6. Gallery Glimpse (Box screen photo gallery) */}
      <HomeGalleryGlimpse />

      {/* 7. Contact & Map Location Glimpse */}
      <HomeContactGlimpse />
    </main>
  );
};

export default Home;
