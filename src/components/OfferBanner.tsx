import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function OfferBanner() {
  const { addToCart, setIsCartOpen } = useCart();

  const handleClaimOffer = () => {
    addToCart({
      id: 'offer-combo-1',
      title: "Sweet Pairing: Shake + Brownie",
      price: 250,
      image: "https://media.istockphoto.com/id/1208146528/photo/relax-time-with-mocha-smoothie-and-chocolate-brownie-pieces.jpg?s=612x612&w=0&k=20&c=VWaWvDH0cSvr_xY-ggDqw-6dMy7oOkjFCdqmGpFysMo="
    });
    setIsCartOpen(true);
  };

  return (
    <section className="relative z-20 w-full px-4 sm:px-6 pt-16 md:pt-24 pb-8 md:pb-12 bg-cafe-dark bg-grain overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#C89B6D]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative rounded-[2rem] overflow-hidden glass-panel border border-[#C89B6D]/20 shadow-[0_20px_50px_rgba(59,42,38,0.5)] group"
        >
          {/* Subtle animated gradient overlay */}
          <div className="absolute top-0 bottom-0 left-[-150%] w-[150%] bg-gradient-to-r from-transparent via-[#C89B6D]/10 to-transparent skew-x-12 group-hover:translate-x-[200%] transition-transform duration-[1.5s] ease-in-out pointer-events-none"></div>

          <div className="flex flex-col md:flex-row">
            {/* Image Side */}
            <div className="w-full md:w-5/12 h-[280px] md:h-auto md:min-h-[360px] relative overflow-hidden shrink-0">
              <img 
                src="https://media.istockphoto.com/id/1208146528/photo/relax-time-with-mocha-smoothie-and-chocolate-brownie-pieces.jpg?s=612x612&w=0&k=20&c=VWaWvDH0cSvr_xY-ggDqw-6dMy7oOkjFCdqmGpFysMo=" 
                alt="Sweet Pairing Combo" 
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              {/* Gradient to smooth out the image edge on mobile / desktop */}
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#3B2A26] via-[#3B2A26]/80 md:via-[#3B2A26]/40 to-transparent md:w-[120%]"></div>
            </div>

            {/* Content Side */}
            <div className="w-full md:w-7/12 p-8 md:p-12 relative flex flex-col justify-center bg-[#3B2A26] md:bg-transparent md:-ml-8 z-10">
              {/* Sparkle Icon */}
              <div className="absolute top-8 right-8 text-[#C89B6D] opacity-60">
                 <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C89B6D]/10 border border-[#C89B6D]/30 mb-6 self-start">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C89B6D] animate-ping"></span>
                <span className="text-[10px] uppercase tracking-widest text-[#C89B6D] font-semibold">Limited Time Offer</span>
              </div>

              <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#F5E6D3] mb-4 leading-tight">
                Sweet Pairing <span className="italic text-[#C89B6D]">Special</span>
              </h3>
              
              <p className="text-[#F5E6D3]/80 text-sm leading-relaxed mb-8 max-w-md font-light">
                Buy any signature creamy shake and get our freshly baked artisan walnut brownie at 50% off. The perfect luxury combo for your cravings.
              </p>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-auto">
                <div className="flex items-center gap-3">
                  <span className="font-serif text-3xl text-[#C89B6D]">₹250</span>
                  <span className="text-sm text-[#F5E6D3]/40 line-through">₹319</span>
                </div>
                
                <button 
                  onClick={handleClaimOffer}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C89B6D] hover:bg-[#F5E6D3] text-[#3B2A26] px-8 py-3.5 rounded-full uppercase tracking-widest text-xs font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(200,155,109,0.2)] hover:shadow-[0_0_30px_rgba(200,155,109,0.4)]"
                >
                  Taste the Combo
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
