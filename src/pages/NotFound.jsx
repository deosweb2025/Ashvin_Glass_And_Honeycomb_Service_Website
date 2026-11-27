import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-24 bg-[#f4f8fa] text-slate-900 honeycomb-bg">
      <div className="max-w-md w-full text-center p-8 rounded-3xl bg-white border border-slate-200 shadow-xl animated-glass-border">
        <div className="text-7xl font-black text-teal-600 mb-2">404</div>
        <h1 className="text-2xl font-bold text-slate-900 mb-3">Page Not Found</h1>
        <p className="text-xs text-slate-600 mb-8 leading-relaxed font-medium">
          The architectural glass or honeycomb page you are looking for has been moved or does not exist.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-teal-600 to-cyan-600 hover:brightness-105 shadow-md shadow-teal-600/30 transition-all"
        >
          <Home className="w-4 h-4" />
          <span>Return to Home</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
