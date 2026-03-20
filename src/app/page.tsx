import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedProperties from '@/components/FeaturedProperties';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <FeaturedProperties />
      
      {/* Why Choose Us Section */}
      <section id="about" className="py-24 bg-secondary/20">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">Why Choose <span className="text-primary italic">EstateElite</span></h2>
            <p className="text-lg text-muted-foreground">
              We redefine luxury real estate through a commitment to excellence, 
              personalized service, and an unmatched portfolio of the world's most desirable homes.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: 'Secure Transactions',
                desc: 'Your safety is our priority with encrypted transactions and verified listings.',
                icon: (
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )
              },
              {
                title: '24/7 Concierge',
                desc: 'Our dedicated team is always available to assist you with any questions.',
                icon: (
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
              {
                title: 'Expert Agents',
                desc: 'Work with experienced agents who know the market inside and out.',
                icon: (
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                )
              }
            ].map((feature, idx) => (
              <div 
                key={idx} 
                className="group p-10 bg-card rounded-[2rem] border border-border/50 premium-shadow hover-lift animate-fade-in transition-all duration-300"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <div className="bg-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Newsletter Section */}
      <section id="contact" className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto glass p-12 md:p-20 rounded-[3rem] text-center relative">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
            
            <h2 className="text-4xl font-bold mb-6 text-foreground">Stay Updated</h2>
            <p className="text-muted-foreground mb-10 text-lg max-w-xl mx-auto">
              Subscribe to our exclusive newsletter to receive early access to new luxury listings and market insights.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Entry your email" 
                className="flex-1 px-8 py-5 rounded-full bg-white border border-border focus:ring-2 focus:ring-primary outline-none text-lg"
              />
              <button className="bg-primary text-primary-foreground px-10 py-5 rounded-full font-bold hover:opacity-90 transition-all premium-shadow whitespace-nowrap">
                Join Now
              </button>
            </form>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}