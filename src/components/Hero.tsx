import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#3B2A26]">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          src="https://media.istockphoto.com/id/1053337334/photo/old-vintage-grungy-brown-wood-panel-tabletop-with-blurred-restaurant-bar-cafe-light-color.jpg?s=612x612&w=0&k=20&c=qfIX8xQWVWqFaoWACyD0m9bPb35CVDewwI_jvfwhlzo=" 
          alt="Crumbl Patisserie & Cafe Interior" 
          className="w-full h-full object-cover object-center sepia-[0.3] contrast-[1.1] brightness-[0.8]"
          referrerPolicy="no-referrer"
        />
        {/* Cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B1E1A]/60 via-[#3B2A26]/80 to-[#2B1E1A] mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E1A] via-transparent to-transparent opacity-90"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGZpbHRlciBpZD0ibgiPjxmZVR1cmJ1bGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIwLjciIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjbikiIG9wYWNpdHk9IjAuMDUiLz48L3N2Zz4=')] opacity-40 mix-blend-overlay"></div>
      </div>

      {/* Floating Cinematic Steam/Smoke Effects */}
      <motion.div 
        animate={{ 
          y: [-20, -120],
          opacity: [0, 0.4, 0],
          scale: [1, 2]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-[#FFF8F1]/5 rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div 
        animate={{ 
          y: [0, -100],
          opacity: [0, 0.3, 0],
          scale: [1, 1.5]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#FFF8F1]/5 rounded-full blur-[80px] pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col items-center text-center mt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex items-center justify-center gap-4"
        >
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#C89B6D]/50"></div>
          <span className="text-[#C89B6D] text-[10px] md:text-xs tracking-[0.4em] uppercase font-light">
            Neemrana, Rajasthan
          </span>
          <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#C89B6D]/50"></div>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[100px] leading-[1.05] tracking-tight text-[#FFF8F1] mb-8"
        >
          Crafted For <br className="hidden sm:block" />
          <span className="italic text-[#C89B6D] font-light">Comfort.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="text-[#F5E6D3]/80 text-lg md:text-xl font-light max-w-2xl mx-auto mb-16 leading-relaxed"
        >
          Handcrafted desserts, artisan coffee, and warm moments in the heart of Neemrana.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-6 items-center"
        >
          <a 
            href="#menu" 
            className="group relative flex items-center gap-3 bg-[#C89B6D] text-[#2B1E1A] px-10 py-5 rounded-full hover:bg-[#FFF8F1] transition-all duration-500 uppercase tracking-[0.15em] text-xs font-semibold overflow-hidden shadow-[0_0_30px_rgba(200,155,109,0.15)] hover:shadow-[0_0_40px_rgba(200,155,109,0.3)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore Our Menu
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            {/* Button subtle inner glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
          </a>
        </motion.div>
      </div>

      {/* Floating Warm Lighting Effect */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#C89B6D]/5 rounded-full blur-[150px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-[#3B2A26]/50 rounded-full blur-[150px] pointer-events-none mix-blend-multiply"></div>
    </section>
  );
}
