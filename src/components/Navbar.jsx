import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'About HCS', href: '#', active: true },
    { label: 'Admission', href: '#' },
    { label: 'Academics', href: '#' },
    { label: 'Notices', href: '#' },
    { label: 'Infrastructure', href: '#' },
    { label: 'Contact Us', href: '#' }
  ];

  return (
    <header 
      id="main-nav" 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-primary-container/95 backdrop-blur-md shadow-ambient py-2' 
          : 'bg-primary-container py-4'
      }`}
    >
      <div className="flex justify-between items-center px-[24px] md:px-[80px] w-full max-w-[1440px] mx-auto">
        {/* Brand Logo */}
        <a className="flex items-center" href="#">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQso96qlbIvWITSpDjCNekWt6ifxWP9iIYBJA33ntaN4W37vsuobLWgquvzkZL6Gj2RBe-BCG8uBQTIQuuGwLu-MwTvH1dOgfnKRO3BAYJsKlCT9nuTm4YTqTzOi4QXdfK8EE2qYWXTkwG6Pk3IQKQ98hg4_ZnNF4sezI19VWRQoh9LGuutTkM3SJLBKArSNQ7-fu6jCFMr7f63dzk3iq3Czfjxjc_1ikeD8014O_Y-fMEEmGBxS6ACdhciWgU17h9C0wKiIypufY" 
            alt="Holy Cross School Logo" 
            className="h-12 w-auto object-contain brightness-0 invert" 
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <a 
              key={idx} 
              className={`font-nav-link text-nav-link text-on-primary transition-colors duration-300 hover:text-secondary-fixed relative ${
                link.active ? 'opacity-100 font-semibold border-b-2 border-secondary-fixed pb-1' : 'opacity-90 hover:opacity-100'
              }`} 
              href={link.href}
            >
              {link.label}
            </a>
          ))}
          <a 
            className="ml-4 px-6 py-3 rounded-full border border-secondary-container text-on-primary font-label-caps text-label-caps hover:bg-secondary-container hover:text-on-secondary-container transition-colors flex items-center gap-2" 
            href="#"
          >
            ADMISSION 2026
            <span className="material-symbols-outlined text-sm">arrow_outward</span>
          </a>
        </nav>

        {/* Mobile Menu Icon */}
        <button 
          className="md:hidden text-on-primary p-2 focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined select-none">
            {isMobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div 
        className={`md:hidden fixed top-[72px] left-0 w-full bg-primary-container border-t border-white/10 transition-all duration-300 ease-in-out z-40 ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible pointer-events-none'
        }`}
      >
        <nav className="flex flex-col p-6 gap-4">
          {navLinks.map((link, idx) => (
            <a 
              key={idx} 
              className={`text-on-primary py-2 px-3 rounded-md hover:bg-white/10 transition-colors ${
                link.active ? 'bg-white/15 font-semibold text-secondary-fixed' : 'opacity-90'
              }`} 
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a 
            className="mt-2 w-full justify-center px-6 py-3 rounded-full border border-secondary-container text-on-primary text-center hover:bg-secondary-container hover:text-on-secondary-container transition-colors flex items-center gap-2" 
            href="#"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            ADMISSION 2026
            <span className="material-symbols-outlined text-sm">arrow_outward</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
