"use client";

import Link from 'next/link';
import Image from 'next/image';

interface PropertyCardProps {
  id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  imageUrl: string;
  type?: string;
}

const PropertyCard = ({ id, title, price, location, bedrooms, bathrooms, area, imageUrl, type = "For Sale" }: PropertyCardProps) => {
  return (
    <Link href={`/properties/${id}`} className="group block">
      <div className="bg-card rounded-2xl overflow-hidden premium-shadow hover-lift border border-border/50 transition-all duration-500 h-full">
        <div className="relative h-72 overflow-hidden">
          {/* Badge */}
          <div className="absolute top-5 left-5 z-10">
            <span className="glass px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary border border-primary/20 shadow-xl">
              {type}
            </span>
          </div>
          
          {/* Wishlist Button */}
          <button className="absolute top-5 right-5 z-10 glass p-2.5 rounded-full shadow-lg group-hover:bg-primary group-hover:text-white transition-all duration-300">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Dark Overlay on Hover */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
        
        <div className="p-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-primary font-bold text-2xl tracking-tight">
                ${price.toLocaleString()}
              </p>
              <h3 className="text-xl font-bold text-foreground mt-1 group-hover:text-primary transition-colors line-clamp-1">{title}</h3>
            </div>
          </div>

          <div className="flex items-center text-muted-foreground text-sm mb-6">
            <svg className="w-4 h-4 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            <span className="line-clamp-1">{location}</span>
          </div>
          
          <div className="grid grid-cols-3 gap-4 py-4 border-t border-border/50">
            <div className="flex flex-col items-center">
              <span className="text-foreground font-bold">{bedrooms}</span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Beds</span>
            </div>
            <div className="flex flex-col items-center border-x border-border/50">
              <span className="text-foreground font-bold">{bathrooms}</span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Baths</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-foreground font-bold">{area}</span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Sq Ft</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;