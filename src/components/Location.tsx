import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-24 bg-gradient-to-b from-[#3B2A26] to-[#2B1E1A] bg-grain border-t border-[#C89B6D]/10 relative">
      {/* CTA Section integration before the grid */}
      <div className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <h2 className="font-serif text-5xl md:text-6xl text-[#FFF8F1] mb-6 tracking-tight">
          Your Perfect Coffee Break <br className="hidden md:block"/>
          <span className="italic text-[#C89B6D] font-light">Starts Here</span>
        </h2>
        <div className="flex flex-wrap justify-center gap-4 mt-10">
           <a 
            href="tel:+917073713239" 
            className="flex items-center gap-3 text-[#2B1E1A] bg-[#C89B6D] hover:bg-[#FFF8F1] px-10 py-4 rounded-full transition-all duration-300 uppercase tracking-[0.15em] text-xs font-semibold shadow-[0_0_20px_rgba(200,155,109,0.15)]"
          >
            Call Now
          </a>
          <a 
            href="#" 
            className="flex items-center gap-3 text-[#F5E6D3] border border-[#C89B6D]/30 hover:border-[#C89B6D] hover:text-[#C89B6D] px-10 py-4 rounded-full transition-all duration-300 uppercase tracking-[0.15em] text-xs"
          >
            Reserve Table
          </a>
          <a 
            href="https://wa.me/917073713239?text=Hello%20Crumbl%20Patisserie%20%26%20Cafe,%20I%20would%20like%20to%20know%20more%20about%20your%20menu%20and%20cafe%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-700/10 text-green-400 border border-green-700/30 hover:bg-green-700/20 px-10 py-4 rounded-full uppercase tracking-[0.15em] text-xs font-semibold transition-colors flex items-center gap-2"
          >
            WhatsApp Us
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-[#FFF8F1] mb-12">Visit <span className="italic text-[#C89B6D]">Crumbl</span></h2>
          
          <div className="space-y-8">
            <div className="flex gap-6">
              <MapPin className="w-6 h-6 text-[#C89B6D] shrink-0 mt-1" />
              <div>
                <h4 className="text-[#C89B6D] font-medium mb-2 uppercase tracking-[0.2em] text-xs">Location</h4>
                <p className="text-[#F5E6D3]/60 leading-relaxed text-sm md:text-base font-light">
                  Shop no -143, RIICO Shopping Complex<br/>
                  Court Road, Near Cambay Hotel<br/>
                  Neemrana, Rajasthan 301705<br/>
                  <span className="text-[#C89B6D] text-[10px] uppercase tracking-widest mt-2 block border border-[#C89B6D]/20 inline-block px-3 py-1 rounded-full bg-[#C89B6D]/5">Parking Available</span>
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <Clock className="w-6 h-6 text-[#C89B6D] shrink-0 mt-1" />
              <div>
                <h4 className="text-[#C89B6D] font-medium mb-2 uppercase tracking-[0.2em] text-xs">Hours</h4>
                <ul className="text-[#F5E6D3]/60 space-y-1 text-sm md:text-base font-light">
                  <li className="flex justify-between w-48"><span>Mon - Sun</span> <span>9am - 11pm</span></li>
                </ul>
              </div>
            </div>

            <div className="flex gap-6">
              <Phone className="w-6 h-6 text-[#C89B6D] shrink-0 mt-1" />
              <div>
                <h4 className="text-[#C89B6D] font-medium mb-2 uppercase tracking-[0.2em] text-xs">Contact</h4>
                <p className="text-[#F5E6D3]/60 text-sm md:text-base cursor-pointer hover:text-[#C89B6D] transition-colors font-light">+91 70737 13239</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Map Placeholder Mock */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="aspect-square md:aspect-[4/3] bg-[#2B1E1A] rounded-[2rem] border border-[#C89B6D]/20 relative overflow-hidden flex justify-center items-center group cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        >
          {/* Mock stylized map background */}
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800')] bg-cover bg-center grayscale mix-blend-luminosity brightness-50 transition-transform duration-[3s] group-hover:scale-110"></div>
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10 flex flex-col items-center">
             <div className="w-20 h-20 bg-[#C89B6D]/10 rounded-full flex items-center justify-center animate-pulse mb-3 backdrop-blur-sm border border-[#C89B6D]/20">
               <div className="w-4 h-4 bg-[#C89B6D] rounded-full shadow-[0_0_20px_#C89B6D]"></div>
             </div>
             <span className="bg-[#2B1E1A]/80 backdrop-blur-md px-5 py-2.5 rounded-full text-[#C89B6D] text-xs tracking-[0.15em] uppercase border border-[#C89B6D]/30 group-hover:bg-[#C89B6D] group-hover:text-[#2B1E1A] transition-all duration-500 shadow-xl">Get Directions</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
