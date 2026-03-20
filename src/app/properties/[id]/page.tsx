"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useState } from 'react';

// Mock property data (in real app, fetch from API)
const propertyData = {
  id: '1',
  title: 'Modern Villa with Ocean View',
  price: 850000,
  location: 'Beverly Hills, CA',
  bedrooms: 5,
  bathrooms: 4,
  area: 3500,
  description: 'Experience luxury living in this stunning modern villa with breathtaking ocean views. This exquisite property features high-end finishes, spacious rooms, and state-of-the-art amenities. The open-concept living area is perfect for entertaining, while the private terrace offers the perfect spot to watch the sunset over the Pacific. Every detail has been meticulously crafted to provide the ultimate in comfort and style.',
  features: [
    'Infinity Swimming Pool',
    'Private Home Theater',
    'Climate Controlled Wine Cellar',
    'Advanced Smart Home System',
    'Professional Gourmet Kitchen',
    'Designer Walk-in Closets',
    'Luxury Spa Bathroom',
    'Tesla Charging 3-car Garage'
  ],
  images: [
    'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
    'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80'
  ],
  agent: {
    name: 'Sarah Johnson',
    phone: '(555) 123-4567',
    email: 'sarah@estateelite.com',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80'
  }
};

export default function PropertyDetails() {
  const params = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [showContactForm, setShowContactForm] = useState(false);

  return (
    <main className="min-h-screen bg-background pb-0">
      <Header />
      
      {/* Top Banner with main image */}
      <div className="relative h-[650px] w-full overflow-hidden">
        <Image
          src={propertyData.images[selectedImage]}
          alt={propertyData.title}
          fill
          className="object-cover transition-transform duration-[2000ms] scale-105 hover:scale-100"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute bottom-16 left-0 right-0">
          <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <div className="text-white animate-fade-in">
              <div className="glass px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-white inline-block mb-6 border border-white/20">
                Premium Listing
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight leading-tight">{propertyData.title}</h1>
              <div className="flex items-center text-white/70 text-xl font-light">
                <svg className="w-6 h-6 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <span>{propertyData.location}</span>
              </div>
            </div>
            <div className="glass p-8 rounded-[2rem] border border-white/20 text-white min-w-[280px] text-center animate-fade-in delay-200">
              <div className="text-xs uppercase tracking-[0.3em] font-bold opacity-60 mb-2">Asking Price</div>
              <div className="text-5xl font-bold tracking-tighter">${propertyData.price.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-8">
            {/* Gallery Thumbnails */}
            <div className="flex gap-4 mb-16 overflow-x-auto pb-6 scrollbar-hide">
              {propertyData.images.map((image, index) => (
                <div
                  key={index}
                  className={`relative min-w-[220px] md:min-w-[280px] h-40 md:h-48 rounded-3xl overflow-hidden cursor-pointer border-2 transition-all duration-500 ${
                    selectedImage === index ? 'border-primary ring-8 ring-primary/5' : 'border-transparent opacity-50 hover:opacity-100 grayscale hover:grayscale-0'
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <Image
                    src={image}
                    alt={`${propertyData.title} - Image ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 mb-20 p-8 md:p-12 bg-secondary/30 rounded-[3rem] border border-secondary/50 backdrop-blur-sm animate-fade-in">
              <div className="text-center">
                <div className="text-4xl font-bold text-foreground mb-2">{propertyData.bedrooms}</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Bedrooms</div>
              </div>
              <div className="text-center border-x border-border/50">
                <div className="text-4xl font-bold text-foreground mb-2">{propertyData.bathrooms}</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Bathrooms</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-foreground mb-2">{propertyData.area}</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Sq Ft</div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-20 animate-fade-in">
              <h2 className="text-4xl font-bold mb-8 text-foreground tracking-tight">Property <span className="text-primary italic">Philosophy</span></h2>
              <p className="text-2xl text-muted-foreground leading-relaxed font-light">{propertyData.description}</p>
            </div>

            {/* Features & Amenities */}
            <div className="mb-20 animate-fade-in">
              <h2 className="text-4xl font-bold mb-10 text-foreground tracking-tight">Exclusive Amenities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {propertyData.features.map((feature, index) => (
                  <div key={index} className="flex items-center p-6 bg-card rounded-2xl border border-border/50 group hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
                    <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center mr-6 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-12">
                      <svg className="w-6 h-6 text-current" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg font-semibold text-foreground/80">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-10">
            {/* Agent Info Card */}
            <div className="bg-card rounded-[3rem] border border-border/50 p-10 premium-shadow sticky top-32 animate-fade-in">
              <h3 className="text-[10px] font-bold mb-10 tracking-[0.3em] uppercase text-muted-foreground text-center">Exclusive Managing Agent</h3>
              <div className="text-center mb-12">
                <div className="relative w-40 h-40 rounded-full overflow-hidden mx-auto mb-8 ring-8 ring-primary/5 p-2 bg-white shadow-xl">
                  <Image
                    src={propertyData.agent.image}
                    alt={propertyData.agent.name}
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <h4 className="text-3xl font-bold text-foreground mb-2">{propertyData.agent.name}</h4>
                <p className="text-primary font-bold tracking-[0.2em] uppercase text-[10px]">Senior Property Associate</p>
              </div>

              <div className="space-y-4 mb-10">
                <a href={`tel:${propertyData.agent.phone}`} className="flex items-center justify-center p-5 rounded-2xl bg-secondary/50 border border-border/50 hover:bg-white transition-all group shadow-sm">
                  <svg className="w-5 h-5 mr-3 text-primary group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042) 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="font-bold text-foreground/80 tracking-tight">{propertyData.agent.phone}</span>
                </a>
                <a href={`mailto:${propertyData.agent.email}`} className="flex items-center justify-center p-5 rounded-2xl bg-secondary/50 border border-border/50 hover:bg-white transition-all group shadow-sm">
                  <svg className="w-5 h-5 mr-3 text-primary group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="font-bold text-foreground/80 tracking-tight">Direct Email</span>
                </a>
              </div>

              <button
                onClick={() => setShowContactForm(!showContactForm)}
                className="w-full bg-primary text-primary-foreground py-6 rounded-2xl font-bold hover:opacity-90 transition-all premium-shadow transform hover:scale-[1.02] active:scale-95 shadow-2xl shadow-primary/30 text-lg"
              >
                Inquire Privately
              </button>

              {/* Animated Form */}
              <div className={`overflow-hidden transition-all duration-700 ease-in-out ${showContactForm ? 'max-h-[600px] mt-10 opacity-100' : 'max-h-0 opacity-0'}`}>
                <form className="space-y-5 border-t border-border pt-10">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full px-6 py-4 bg-secondary/30 border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-6 py-4 bg-secondary/30 border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                  <textarea
                    placeholder="Briefly describe your interest..."
                    rows={4}
                    className="w-full px-6 py-4 bg-secondary/30 border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none resize-none transition-all"
                  ></textarea>
                  <button
                    type="submit"
                    className="w-full bg-foreground text-background py-5 rounded-xl font-bold hover:bg-foreground/90 transition-all shadow-xl"
                  >
                    Send Confidential Message
                  </button>
                </form>
              </div>
            </div>
            
            {/* Context Card */}
            <div className="bg-secondary/10 rounded-[3rem] border border-border/50 p-10 backdrop-blur-sm animate-fade-in delay-300">
              <h3 className="text-xl font-bold mb-8 text-foreground flex items-center tracking-tight">
                <svg className="w-6 h-6 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Market Intelligence
              </h3>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">
                    <span>Investment Reserve</span>
                    <span>20% Entry</span>
                  </div>
                  <div className="h-3 w-full bg-border/50 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[20%] rounded-full shadow-[0_0_10px_rgba(var(--primary),0.5)]"></div>
                  </div>
                </div>
                <div className="bg-card/40 p-8 rounded-3xl border border-border/30 backdrop-blur-md">
                  <div className="text-center">
                    <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground mb-3">Estimated Monthly Utility</div>
                    <div className="text-4xl font-bold text-foreground tracking-tighter">$4,250</div>
                    <div className="text-[10px] text-muted-foreground/60 mt-4 italic font-medium">*Inclusive of market rates at 4.5% APR</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}