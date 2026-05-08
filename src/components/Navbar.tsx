import { motion } from 'motion/react';
import { MapPin, Menu as MenuIcon, X, ShoppingBag } from 'lucide-react';
import { useState, useEffect } from 'react';
import Logo from './Logo';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'glass-panel py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="z-50">
          <Logo iconSize={32} />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8 text-sm uppercase tracking-[0.15em] font-medium text-cafe-beige">
            <a href="#about" className="hover:text-cafe-gold transition-colors">About</a>
            <a href="#menu" className="hover:text-cafe-gold transition-colors">Menu</a>
            <a href="#gallery" className="hover:text-cafe-gold transition-colors">Gallery</a>
            <a href="#reviews" className="hover:text-cafe-gold transition-colors">Reviews</a>
            <a href="#location" className="hover:text-cafe-gold transition-colors">Visit Us</a>
          </div>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="group relative flex items-center gap-2 border border-cafe-gold/50 text-cafe-gold px-6 py-2.5 rounded-full hover:bg-cafe-gold hover:text-cafe-dark transition-all duration-300 text-sm tracking-[0.1em] uppercase font-semibold"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden lg:inline">Your Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full group-hover:bg-cafe-dark group-hover:text-cafe-gold transition-colors">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Toggle & Cart */}
        <div className="flex md:hidden items-center gap-4 z-50">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="text-cafe-gold relative"
          >
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            className="text-cafe-cream"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 bg-cafe-dark/95 backdrop-blur-xl z-40 flex flex-col justify-center items-center transition-all duration-500 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}>
          <div className="flex flex-col items-center gap-8 text-xl uppercase tracking-[0.2em] font-serif">
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-cafe-beige hover:text-cafe-gold transition-colors">About</a>
            <a href="#menu" onClick={() => setIsMobileMenuOpen(false)} className="text-cafe-beige hover:text-cafe-gold transition-colors">Menu</a>
            <a href="#gallery" onClick={() => setIsMobileMenuOpen(false)} className="text-cafe-beige hover:text-cafe-gold transition-colors">Gallery</a>
            <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="text-cafe-beige hover:text-cafe-gold transition-colors">Reviews</a>
            <a href="#location" onClick={() => setIsMobileMenuOpen(false)} className="text-cafe-beige hover:text-cafe-gold transition-colors">Visit Us</a>
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsCartOpen(true);
              }}
              className="mt-8 flex items-center gap-3 border border-cafe-gold text-cafe-gold px-8 py-3 rounded-full hover:bg-cafe-gold hover:text-cafe-dark transition-all duration-300 uppercase text-sm tracking-[0.15em] font-sans font-semibold"
            >
              <ShoppingBag className="w-5 h-5" />
              View Cart {cartCount > 0 && `(${cartCount})`}
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
