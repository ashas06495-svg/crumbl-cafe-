import { ArrowRight } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-cafe-dark pt-24 pb-12 px-6 bg-grain">
      <div className="max-w-7xl mx-auto flex flex-col items-center md:items-start md:flex-row justify-between gap-16 border-b border-cafe-brown/30 pb-16 mb-8">
        
        <div className="flex flex-col items-center md:items-start max-w-xs">
          <a href="#" className="mb-6">
            <Logo iconSize={40} className="text-cafe-cream hover:text-cafe-gold items-start" />
          </a>
          <p className="text-cafe-muted text-sm leading-relaxed text-center md:text-left">
            The Best Bakery and Sweet Shop in Neemrana. Premium coffee, handcrafted desserts, and fresh bakery delights.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-start">
          <h4 className="text-cafe-gold text-sm tracking-widest uppercase mb-6 font-semibold">Newsletter</h4>
          <p className="text-cafe-muted text-sm mb-4">Join our inner circle for exclusive events.</p>
          <div className="relative w-full max-w-sm">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full bg-transparent border-b border-cafe-brown/50 pb-2 text-cafe-cream focus:outline-none focus:border-cafe-gold transition-colors text-sm placeholder:text-cafe-muted/50 font-light"
            />
            <button className="absolute right-0 top-0 text-cafe-gold hover:text-cafe-cream transition-colors">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex gap-16 text-center md:text-left">
           <div>
              <h4 className="text-cafe-cream text-sm tracking-widest uppercase mb-6 font-semibold">Links</h4>
              <ul className="space-y-4 text-cafe-muted text-sm font-light">
                <li><a href="#about" className="hover:text-cafe-gold transition-colors">About</a></li>
                <li><a href="#menu" className="hover:text-cafe-gold transition-colors">Menu</a></li>
                <li><a href="#reviews" className="hover:text-cafe-gold transition-colors">Reviews</a></li>
              </ul>
           </div>
           <div>
              <h4 className="text-cafe-cream text-sm tracking-widest uppercase mb-6 font-semibold">Social</h4>
              <ul className="space-y-4 text-cafe-muted text-sm font-light">
                <li><a href="#" className="hover:text-cafe-gold transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-cafe-gold transition-colors">TikTok</a></li>
                <li><a href="#" className="hover:text-cafe-gold transition-colors">Pinterest</a></li>
              </ul>
           </div>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-cafe-muted/50 font-light space-y-4 md:space-y-0">
        <p>© 2026 Crumbl Patisserie & Cafe. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-cafe-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cafe-gold transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
