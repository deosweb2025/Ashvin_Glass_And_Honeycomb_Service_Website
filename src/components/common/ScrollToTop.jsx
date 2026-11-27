import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const routeTitles = {
  '/': 'Ashvin Glass & Honeycomb Service | Architectural Glass & UPVC Kolkata',
  '/about': 'About Us | Ashvin Glass & Honeycomb Service Kolkata',
  '/services': 'Our Services | UPVC, Shower Enclosures, LED Mirrors & Honeycomb',
  '/gallery': 'Project Gallery & Videos | Ashvin Glass & Honeycomb Service',
  '/contact': 'Contact Arjun Chakraborty | Ashvin Glass & Honeycomb Service',
};

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });

    document.title =
      routeTitles[pathname] ||
      'Ashvin Glass & Honeycomb Service | Kolkata';
  }, [pathname]);

  return null;
};

export default ScrollToTop;
