import PropertyCard from './PropertyCard';

const featuredProperties = [
  {
    id: '1',
    title: 'Modern Villa with Ocean View',
    price: 850000,
    location: 'Beverly Hills, CA',
    bedrooms: 5,
    bathrooms: 4,
    area: 3500,
    imageUrl: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
    type: 'Luxury'
  },
  {
    id: '2',
    title: 'Downtown Luxury Apartment',
    price: 450000,
    location: 'New York, NY',
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
    type: 'Apartment'
  },
  {
    id: '3',
    title: 'Suburban Family Home',
    price: 325000,
    location: 'Austin, TX',
    bedrooms: 4,
    bathrooms: 3,
    area: 2200,
    imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
    type: 'Family'
  },
  {
    id: '4',
    title: 'Beachfront Paradise',
    price: 1200000,
    location: 'Miami, FL',
    bedrooms: 6,
    bathrooms: 5,
    area: 4200,
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
    type: 'Modern'
  }
];

const FeaturedProperties = () => {
  return (
    <section id="properties" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-primary/10 px-3 py-1 rounded-full mb-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Exclusive Listings</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
              Featured <span className="text-primary italic">Collections</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Discover our handpicked selection of premium properties across the country, 
              curated for their exceptional design and prime locations.
            </p>
          </div>
          
          <button className="group flex items-center space-x-2 text-primary font-bold hover:underline transition-all">
            <span>View All Properties</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {featuredProperties.map((property, idx) => (
            <div key={property.id} className="animate-fade-in" style={{ animationDelay: `${idx * 150}ms` }}>
              <PropertyCard {...property} />
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 rounded-[2.5rem] bg-secondary/30 border border-secondary/50 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[100px]"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4 text-foreground">Thinking of selling your property?</h3>
            <p className="text-muted-foreground mb-10 max-w-xl mx-auto text-lg leading-relaxed">
              Our market leading valuation experts provide the most accurate assessments for your luxury assets. 
              Join our exclusive network today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-primary text-primary-foreground px-10 py-5 rounded-full font-bold hover:opacity-90 transition-all premium-shadow transform hover:scale-105 active:scale-95">
                List Your Property
              </button>
              <button className="w-full sm:w-auto bg-white text-foreground px-10 py-5 rounded-full font-bold hover:bg-gray-50 transition-all border border-border shadow-sm">
                Get a Valuation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;