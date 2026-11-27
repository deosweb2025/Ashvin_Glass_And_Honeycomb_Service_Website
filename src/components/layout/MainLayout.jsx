import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingCallButton from './FloatingCallButton';
import ScrollToTop from '../common/ScrollToTop';

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f8fa] text-slate-900 selection:bg-teal-600 selection:text-white">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <FloatingCallButton />
      <Footer />
    </div>
  );
};

export default MainLayout;
