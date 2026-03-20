"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3 shadow-lg' : 'bg-transparent py-5'
      }`}
    >
      <nav className="container mx-auto px-6">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            <span className={scrolled ? 'text-primary' : 'text-white'}>Estate</span>
            <span className={scrolled ? 'text-foreground' : 'text-blue-200'}>Elite</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {['Home', 'Properties', 'About', 'Contact'].map((item) => (
              <Link 
                key={item}
                href={item === 'Home' ? '/' : `#${item.toLowerCase()}`} 
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  scrolled ? 'text-foreground/80' : 'text-white/90'
                }`}
              >
                {item}
              </Link>
            ))}
            <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-all premium-shadow transform hover:scale-105 active:scale-95">
              List Property
            </button>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg 
              className={`w-6 h-6 ${scrolled ? 'text-foreground' : 'text-white'}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-white/95 backdrop-blur-lg rounded-2xl p-6 shadow-xl space-y-4 border border-white/20 text-center">
            {['Home', 'Properties', 'About', 'Contact'].map((item) => (
              <Link 
                key={item}
                href={item === 'Home' ? '/' : `#${item.toLowerCase()}`} 
                className="block text-base font-medium text-foreground/80 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
            <button className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-xl text-sm font-semibold shadow-lg shadow-primary/20">
              List Property
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;