import { motion } from 'motion/react';
import { Coffee, ShieldCheck, Heart, UserPlus, Clock } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 relative overflow-hidden bg-[#2e201c] bg-grain">
      {/* Cinematic glows */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#C89B6D]/5 rounded-full blur-[150px] pointer-events-none mix-blend-screen"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-20 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#C89B6D] text-xs tracking-[0.3em] uppercase font-light mb-6 block">The Ambience</span>
            <h2 className="font-serif text-5xl md:text-6xl text-[#FFF8F1] mb-6">
              The <span className="italic text-[#C89B6D] font-light">Crumbl</span> Experience
            </h2>
            <p className="text-[#F5E6D3]/60 max-w-xl mx-auto font-light tracking-wide text-sm md:text-base">
              Family-friendly, hygienic, and designed for your comfort.
            </p>
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[280px]">
          
          {/* Large Image Block */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2 rounded-[2rem] overflow-hidden relative group shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
          >
            <img 
              src="https://media.istockphoto.com/id/2207892452/photo/modern-caf%C3%A9-interior-with-stylish-wooden-furniture-sleek-decor-and-warm-ambient-lighting.jpg?s=612x612&w=0&k=20&c=AHtwnM-8ZTfkXbX9ptQKJgVPSryVEfXa7CZf8bMsjRc=" 
              alt="Cozy interior seating" 
              className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105 sepia-[.15]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E1A]/90 via-[#3B2A26]/30 to-transparent mix-blend-multiply opacity-80 group-hover:opacity-60 transition-opacity duration-1000"></div>
            <div className="absolute bottom-10 left-10 right-10 z-10">
              <h3 className="font-serif text-4xl text-[#FFF8F1] mb-4">Aesthetic Ambience</h3>
              <p className="text-[#F5E6D3]/80 text-sm md:text-base font-light max-w-md">Instagram-worthy interiors, cozy seating, and a warm relaxing atmosphere designed for unforgettable evenings.</p>
            </div>
          </motion.div>

          {/* Small Feature Blocks */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-panel rounded-[2rem] p-8 flex flex-col items-start justify-center bg-[#3B2A26]/40 border border-[#C89B6D]/10 hover:border-[#C89B6D]/30 transition-colors duration-500 shadow-xl relative overflow-hidden group"
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#C89B6D]/10 rounded-full blur-[30px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <ShieldCheck className="w-8 h-8 text-[#C89B6D] mb-6 relative z-10" />
            <h4 className="text-[#FFF8F1] font-serif text-2xl mb-3 relative z-10">Hygienic Kitchen</h4>
            <p className="text-[#F5E6D3]/60 text-sm font-light relative z-10">Our kitchen maintains the absolute highest standards of cleanliness.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-panel rounded-[2rem] p-8 flex flex-col items-start justify-center bg-[#2B1E1A]/60 border border-[#C89B6D]/10 hover:border-[#C89B6D]/30 transition-colors duration-500 shadow-xl relative overflow-hidden group"
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#C89B6D]/10 rounded-full blur-[30px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <Heart className="w-8 h-8 text-[#C89B6D] mb-6 relative z-10" />
            <h4 className="text-[#FFF8F1] font-serif text-2xl mb-3 relative z-10">Freshly Baked</h4>
            <p className="text-[#F5E6D3]/60 text-sm font-light relative z-10">Every pastry and bread is baked fresh every single morning.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 glass-panel rounded-[2rem] p-10 bg-[#3B2A26]/20 border border-[#C89B6D]/10 hover:border-[#C89B6D]/30 transition-colors duration-500 relative overflow-hidden flex flex-col justify-center shadow-xl group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C89B6D]/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1.5s] ease-in-out"></div>
            <div className="relative z-10">
              <Coffee className="w-10 h-10 text-[#C89B6D] mb-6" />
              <h4 className="text-[#FFF8F1] font-serif text-3xl mb-4">Premium Coffee & Service</h4>
              <p className="text-[#F5E6D3]/60 text-sm md:text-base font-light max-w-lg leading-relaxed">We serve premium roasted coffee with fast and friendly service to ensure your coffee break is perfect and emotionally comforting.</p>
            </div>
            {/* Visual flair */}
            <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-[#C89B6D]/10 to-transparent pointer-events-none mix-blend-overlay"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
