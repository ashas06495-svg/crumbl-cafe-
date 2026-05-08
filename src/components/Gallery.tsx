import { motion, useScroll, useTransform } from 'motion/react';
import { Instagram, Heart, Play, Sparkles } from 'lucide-react';
import { useRef } from 'react';

const trendingItems = [
  {
    title: "Lotus Biscoff Cheesecake",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=800",
    likes: "2.4k"
  },
  {
    title: "Nutella Shake",
    image: "https://images.unsplash.com/photo-1572490122747-3968bdf567f3?auto=format&fit=crop&q=80&w=800",
    likes: "1.8k"
  },
  {
    title: "Choco Lava Cake",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=800",
    likes: "3.2k"
  },
  {
    title: "Hazelnut Cold Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800",
    likes: "2.9k"
  }
];

const reelImagesLeft = [
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800",
];

const reelImagesRight = [
  "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800",
];

const mobileReels = [...reelImagesLeft, ...reelImagesRight];

export default function Gallery() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yLeft = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const yRight = useTransform(scrollYProgress, [0, 1], [100, -200]);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-[#3B2A26] bg-grain relative overflow-hidden" ref={containerRef}>
      {/* Cinematic Ambient Glow */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGZpbHRlciBpZD0ibgiPjxmZVR1cmJ1bGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIwLjciIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjbikiIG9wYWNpdHk9IjAuMDYiLz48L3N2Zz4=')] opacity-50 pointer-events-none mix-blend-overlay"></div>
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#C89B6D]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-[#C89B6D]/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col items-center mb-16 md:mb-24 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] mb-6 p-[2px]">
              <div className="w-full h-full bg-[#3B2A26] rounded-full flex items-center justify-center">
                <Instagram className="w-6 h-6 text-[#F5E6D3]" />
              </div>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#F5E6D3] mb-4">
              Moments Worth <span className="italic text-[#C89B6D]">Posting</span>
            </h2>
            <p className="text-[#F5E6D3]/70 font-light max-w-xl mx-auto text-sm md:text-base leading-relaxed">
              Every corner, every dessert, every coffee crafted for comfort and memories.
            </p>
          </motion.div>
        </div>

        {/* Trending Mini Section */}
        <div className="mb-20 md:mb-32">
          <div className="flex items-center gap-3 mb-8">
            <Sparkles className="w-5 h-5 text-[#C89B6D]" />
            <h3 className="text-lg md:text-xl font-serif text-[#F5E6D3]">Trending at Crumbl</h3>
          </div>
          
          <div className="flex overflow-x-auto pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 gap-4 sm:gap-6 snap-x snap-mandatory scrollbar-hide">
            {trendingItems.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="min-w-[240px] sm:min-w-[280px] snap-center group cursor-pointer relative"
              >
                <div className="aspect-[4/5] rounded-[2rem] overflow-hidden relative shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
                  <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-black/10 transition-colors duration-500"></div>
                  
                  {/* Glowing "Most Posted" Badge */}
                  {i === 0 && (
                    <div className="absolute top-4 left-4 z-20 bg-black/40 backdrop-blur-md border border-[#C89B6D]/30 text-[#C89B6D] text-[10px] uppercase font-semibold tracking-widest px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-[0_0_15px_rgba(200,155,109,0.3)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C89B6D] animate-pulse"></span>
                      Most Posted
                    </div>
                  )}

                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110 sepia-[.1] contrast-[1.05]"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-20">
                    <h4 className="font-serif text-[#F5E6D3] text-lg mb-2">{item.title}</h4>
                    <div className="flex items-center gap-1 text-[#F5E6D3]/80 text-xs font-medium">
                      <Heart className="w-3.5 h-3.5 fill-current" />
                      {item.likes}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Asymmetrical Reel Grid (Desktop) */}
        <div className="hidden md:grid grid-cols-2 gap-6 lg:gap-10 h-[900px] overflow-hidden relative rounded-[3rem] px-4">
          {/* Left Column (Scrolling UP) */}
          <motion.div style={{ y: yLeft }} className="flex flex-col gap-6 lg:gap-10">
            {reelImagesLeft.map((src, i) => (
              <div key={i} className="relative aspect-[9/16] rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.4)] group">
                <div className="absolute inset-0 bg-[#C89B6D]/10 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full bg-black/20 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                   <Play className="w-6 h-6 text-white ml-1" />
                </div>
                <img 
                  src={src} 
                  alt="Gallery Reel" 
                  className="w-full h-full object-cover sepia-[.2] contrast-110 saturate-[1.1] brightness-90 transition-transform duration-[3s] group-hover:scale-[1.05]"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </motion.div>

          {/* Right Column (Scrolling DOWN) */}
          <motion.div style={{ y: yRight }} className="flex flex-col gap-6 lg:gap-10 -mt-[200px]">
            {reelImagesRight.map((src, i) => (
              <div key={i} className="relative aspect-[9/16] rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.4)] group">
                <div className="absolute inset-0 bg-[#C89B6D]/10 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full bg-black/20 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                   <Play className="w-6 h-6 text-white ml-1" />
                </div>
                <img 
                  src={src} 
                  alt="Gallery Reel" 
                  className="w-full h-full object-cover sepia-[.2] contrast-110 saturate-[1.1] brightness-90 transition-transform duration-[3s] group-hover:scale-[1.05]"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </motion.div>
          
          {/* Gradient overlays for smooth fading edges */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#3B2A26] to-transparent z-30 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#3B2A26] to-transparent z-30 pointer-events-none"></div>
        </div>

        {/* Mobile Reel Slider */}
        <div className="md:hidden flex overflow-x-auto pb-12 -mx-4 px-4 gap-4 snap-x snap-mandatory scrollbar-hide">
          {mobileReels.map((src, i) => (
            <div key={i} className="min-w-[85vw] snap-center relative aspect-[9/16] rounded-[2rem] overflow-hidden shadow-2xl">
              <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center border border-white/10">
                <Play className="w-4 h-4 text-white ml-1" />
              </div>
              <img 
                src={src} 
                alt="Instagram Reel" 
                className="w-full h-full object-cover sepia-[.2] contrast-110 saturate-[1.1]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent z-10 flex flex-col justify-end p-6">
                 <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f09433] to-[#bc1888] p-[1px]">
                      <div className="w-full h-full bg-[#3B2A26] rounded-full overflow-hidden flex items-center justify-center border border-[#3B2A26]">
                         <img src={trendingItems[0].image} className="w-full h-full object-cover" alt="Avatar" />
                      </div>
                    </div>
                    <span className="text-white text-sm font-medium">crumblneemrana</span>
                 </div>
                 <p className="text-white/80 text-xs font-light line-clamp-2">The weekend therapy you didn't know you needed. Drop by for comfort in every cup. ☕✨</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
