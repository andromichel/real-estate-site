import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          <div className="md:col-span-4 max-w-sm">
            <h3 className="text-3xl font-bold mb-8 tracking-tighter">
              <span className="text-primary">Estate</span>Elite
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10 italic opacity-80">
              "Redefining luxury living through impeccable design and unmatched service."
            </p>
            <div className="flex space-x-5">
              {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map((social) => (
                <button key={social} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 group">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-white/20 group-hover:bg-primary-foreground transition-colors rounded-sm"></div>
                </button>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-primary">Discover</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-muted-foreground hover:text-white transition-colors text-sm font-medium">Home</Link></li>
              <li><Link href="#properties" className="text-muted-foreground hover:text-white transition-colors text-sm font-medium">Collections</Link></li>
              <li><Link href="#about" className="text-muted-foreground hover:text-white transition-colors text-sm font-medium">Philosophy</Link></li>
              <li><Link href="#contact" className="text-muted-foreground hover:text-white transition-colors text-sm font-medium">Contact</Link></li>
            </ul>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-primary">Portfolio</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-muted-foreground hover:text-white transition-colors text-sm font-medium">Modern Villas</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white transition-colors text-sm font-medium">Penthouses</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white transition-colors text-sm font-medium">Ocean Front</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white transition-colors text-sm font-medium">Luxury Estates</Link></li>
            </ul>
          </div>
          
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-primary">Headquarters</h4>
            <ul className="space-y-6 text-muted-foreground text-sm">
              <li className="flex items-start">
                <svg className="w-5 h-5 mr-4 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <span>123 Real Estate Avenue,<br />Suite 500, Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 mr-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>(555) 123-4567</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-[0.2em] opacity-50">&copy; 2026 ESTATEELITE. HANDCRAFTED FOR EXCELLENCE.</p>
          <div className="flex space-x-8">
            <Link href="#" className="text-muted-foreground hover:text-white text-[10px] font-bold uppercase tracking-[0.2em] transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-muted-foreground hover:text-white text-[10px] font-bold uppercase tracking-[0.2em] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;