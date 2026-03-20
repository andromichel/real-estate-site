"use client";

import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative h-[850px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 scale-105 hover:scale-100"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')` 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
      </div>
      
      <div className="relative container mx-auto px-6 z-10">
        <div className="max-w-3xl text-white">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 mb-8 animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-xs font-semibold uppercase tracking-wider">Premium Real Estate</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight animate-fade-in delay-100">
            Find Your <br />
            <span className="text-gradient">Masterpiece</span>
          </h1>
          
          <p className="text-xl mb-12 text-white/70 max-w-xl animate-fade-in delay-200 leading-relaxed">
            Exclusive access to the world's most luxurious properties. 
            Experience living like never before in spaces designed for the elite.
          </p>
          
          {/* Search Bar Refactored */}
          <div className="glass p-2 rounded-2xl md:rounded-full shadow-2xl animate-fade-in delay-300 max-w-4xl">
            <div className="flex flex-col md:flex-row items-center gap-2">
              <div className="flex-1 w-full px-6 py-4 flex items-center space-x-4">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Where are you looking?"
                  className="bg-transparent border-none focus:ring-0 text-gray-900 placeholder-gray-500 w-full text-lg outline-none"
                />
              </div>
              
              <div className="hidden md:block w-px h-10 bg-gray-200"></div>
              
              <div className="flex-1 w-full px-6 py-4 flex items-center space-x-4">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1" />
                </svg>
                <select className="bg-transparent border-none focus:ring-0 text-gray-900 w-full text-lg cursor-pointer appearance-none outline-none">
                  <option>Property Type</option>
                  <option>Modern Villa</option>
                  <option>Penthouse</option>
                  <option>Ocean Front</option>
                </select>
              </div>

              <button className="w-full md:w-auto bg-primary text-primary-foreground px-10 py-5 rounded-xl md:rounded-full hover:opacity-90 transition-all font-bold text-lg shadow-lg shadow-primary/30 transform hover:scale-[1.02] active:scale-95">
                Search
              </button>
            </div>
          </div>

          {/* Stats Refactored */}
          <div className="flex flex-wrap gap-16 mt-20 animate-fade-in delay-300">
            <div className="group cursor-default">
              <div className="text-4xl font-bold mb-1 group-hover:text-primary transition-colors text-white">1.2k+</div>
              <div className="text-white/50 text-xs font-bold tracking-[0.2em] uppercase">Listings</div>
            </div>
            <div className="group cursor-default">
              <div className="text-4xl font-bold mb-1 group-hover:text-primary transition-colors text-white">450+</div>
              <div className="text-white/50 text-xs font-bold tracking-[0.2em] uppercase">Partners</div>
            </div>
            <div className="group cursor-default">
              <div className="text-4xl font-bold mb-1 group-hover:text-primary transition-colors text-white">15k+</div>
              <div className="text-white/50 text-xs font-bold tracking-[0.2em] uppercase">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;