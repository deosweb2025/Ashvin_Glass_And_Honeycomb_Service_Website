import React from 'react';

/**
 * Custom Architectural Glass Prism & Honeycomb Hexagon Logo
 * Features an interlocking honeycomb frame, faceted glass sheen, and geometric 'A' monogram.
 */
const BrandLogo = ({ size = 'md' }) => {
  const dimensions = size === 'sm' ? 'w-10 h-10' : 'w-11 h-11';

  return (
    <div className={`relative ${dimensions} shrink-0 rounded-xl shadow-md shadow-teal-600/25 group-hover:shadow-teal-500/40 transition-all duration-300`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        className="w-full h-full group-hover:scale-105 transition-transform duration-300"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="logoBgGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#091c22" />
            <stop offset="100%" stopColor="#0f2f38" />
          </linearGradient>
          <linearGradient id="logoTealPrism" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5eead4" />
            <stop offset="50%" stopColor="#0d9488" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id="logoGlassFacet" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#logoBgGrad)" stroke="url(#logoTealPrism)" strokeWidth="2.5" />
        <path d="M32 10L51 21V43L32 54L13 43V21L32 10Z" fill="url(#logoGlassFacet)" stroke="url(#logoTealPrism)" strokeWidth="2" strokeLinejoin="round" />
        <path d="M32 10L51 21L32 32L13 21L32 10Z" fill="#ffffff" fillOpacity="0.09" />
        <path d="M32 19L42 42H36.8L34.6 36.5H29.4L27.2 42H22L32 19ZM32 25.8L30.2 32.5H33.8L32 25.8Z" fill="#ffffff" />
        <circle cx="32" cy="10" r="2" fill="#5eead4" />
      </svg>
    </div>
  );
};

export default BrandLogo;
