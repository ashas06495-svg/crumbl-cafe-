import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-40 relative overflow-hidden bg-[#2B1E1A] text-left">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://media.istockphoto.com/id/539199982/photo/blur-dark-bar-or-cafe-at-night.jpg?s=612x612&w=0&k=20&c=W_MlPP3u4OHCDbYy5MZLym4qlQRU-wRFSUddc-GfMDs=" 
          alt="Background" 
          className="w-full h-full object-cover opacity-15 mix-blend-luminosity"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B1E1A] via-[#2B1E1A]/80 to-[#2B1E1A]"></div>
        <div className="absolute inset-0 bg-grain opacity-50"></div>
      </div>

      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cafe-gold/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen z-0"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left: Images */}
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative z-10 w-4/5 ml-auto"
          >
             <div className="aspect-[3/4] rounded-[2rem] overflow-hidden group shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] filter">
               <img 
                 src="https://images.unsplash.com/photo-1602351447937-745cb720612f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2FrZXN8ZW58MHx8MHx8fDA%3D" 
                 alt="Crumbl Bakery Cakes" 
                 className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105 sepia-[.1] contrast-105"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E1A]/80 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-1000"></div>
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute bottom-10 left-0 w-3/5 z-20"
          >
            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-2 bg-[#3B2A26]/80 glass-panel border border-[#C89B6D]/20">
               <img 
                 src="https://media.istockphoto.com/id/2153912560/photo/modern-coffee-shop-interior-with-tables-coffee-maker-pastries-and-walled-garden.jpg?s=612x612&w=0&k=20&c=zmXfBhkgKJdDkW7iVS4A0nIQzfMC43dTsaA2w5YEYk4=" 
                 alt="Crumbl Interior" 
                 className="w-full h-full object-cover rounded-[1.5rem] sepia-[.15]"
                 referrerPolicy="no-referrer"
               />
             </div>
          </motion.div>
          
          {/* Decorative element */}
          <div className="absolute -left-10 top-1/4 text-[#C89B6D]/5 font-serif text-[180px] leading-none italic z-0 select-none">
            01
          </div>
        </div>

        {/* Right: Content */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:pl-12"
        >
          <span className="text-[#C89B6D] text-xs tracking-[0.3em] uppercase font-light mb-6 block">Our Philosophy</span>
          <h2 className="font-serif text-5xl md:text-6xl text-[#FFF8F1] mb-8 leading-tight tracking-tight">
            Handcrafted <br/>
            <span className="italic text-[#C89B6D] font-light">With Love.</span>
          </h2>
          
          <div className="space-y-6 text-base md:text-lg text-[#F5E6D3]/80 font-light leading-relaxed">
            <p>
              Welcome to Crumbl Patisserie & Cafe, the highly rated premium bakery and sweet shop in the heart of Neemrana. We believe that every pastry tells a story and every cup of coffee is an opportunity to pause, breathe, and enjoy the moment.
            </p>
            <p>
              Our passion lies in handcrafted baking using only the freshest ingredients. From 100% eggless cakes to our signature thick shakes, pizzas, and artisan coffee, we have created a family-friendly oasis where quality meets comfort. Whether you are seeking a relaxing environment to work or a beautiful aesthetic to gather with loved ones, Crumbl offers a luxury cafe experience like no other.
            </p>
          </div>

          <div className="mt-14 flex flex-wrap gap-12">
            <div className="border-l border-[#C89B6D]/30 pl-6 relative overflow-hidden group">
              <span className="block font-serif text-4xl text-[#C89B6D] mb-2 group-hover:-translate-y-1 transition-transform duration-500">100%</span>
              <span className="text-xs uppercase tracking-widest text-[#F5E6D3]/60 mb-1 block">Eggless Cakes</span>
            </div>
            <div className="border-l border-[#C89B6D]/30 pl-6 relative overflow-hidden group">
              <span className="block font-serif text-4xl text-[#C89B6D] mb-2 group-hover:-translate-y-1 transition-transform duration-500">Fresh</span>
              <span className="text-xs uppercase tracking-widest text-[#F5E6D3]/60 mb-1 block">Baked Daily</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
