import { motion } from 'motion/react';
import { Quote, Star, CheckCircle2 } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

const testimonials = [
  {
    quote: "Walking into this lounge feels like a warm embrace. The Hazelnut Cold Coffee paired with the ambience is nothing short of therapeutic.",
    author: "Rahul S.",
    date: "1 week ago",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "A perfectly executed space. The Biscoff Cheesecake is an absolute masterpiece, and the interior simply begs you to stay a little longer.",
    author: "Priya M.",
    date: "2 weeks ago",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "There's a subtle elegance in everything they serve. Unwinding here under the soft lights with a premium dessert is my new weekend ritual.",
    author: "Amit K.",
    date: "1 month ago",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "Easily the most aesthetic cafe experience in town. They haven't just crafted a menu, they've curated a beautiful memory.",
    author: "Sneha D.",
    date: "3 weeks ago",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "From the warm caramel lighting to the molten chocolate lava cake, every detail here feels deeply intentional and luxurious.",
    author: "Vikram R.",
    date: "2 months ago",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "A stunning patisserie. It’s comforting, warm, and the quality of their pastries rivals absolute premium European lounges.",
    author: "Natasha B.",
    date: "1 month ago",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
  }
];

export default function Testimonials() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-scroll logic
  useEffect(() => {
    let animationFrameId: number;
    let lastTimestamp = 0;
    const scrollSpeed = 0.5; // pixels per frame

    const scroll = (timestamp: number) => {
      if (!isHovered && scrollRef.current) {
        if (!lastTimestamp) lastTimestamp = timestamp;
        const deltaTime = timestamp - lastTimestamp;
        
        if (deltaTime > 16) { // rough 60fps cap
          setScrollPosition((prev) => {
            const next = prev + scrollSpeed;
            // Reset when we've scrolled past half the content (which is duplicated)
            if (scrollRef.current && next >= scrollRef.current.scrollWidth / 2) {
              return 0;
            }
            return next;
          });
          lastTimestamp = timestamp;
        }
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered]);

  return (
    <section className="py-24 md:py-32 relative bg-[#3B2A26] overflow-hidden bg-grain">
      {/* Decorative ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-[#C89B6D]/10 rounded-[100%] blur-[150px] pointer-events-none mix-blend-screen"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-cafe-gold text-sm tracking-[0.2em] uppercase font-semibold mb-4 block">Loved By Neemrana</span>
          <h2 className="font-serif text-4xl md:text-6xl text-cafe-cream mb-6">
            Real Moments, <span className="italic text-cafe-gold">Real Cravings</span>
          </h2>
          <p className="text-cafe-beige max-w-2xl mx-auto font-light leading-relaxed md:text-lg mb-10">
            Unforgettable cafe experiences trusted by thousands.
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 text-sm text-cafe-cream">
            <div className="flex items-center gap-3 glass-panel px-6 py-3 rounded-full border border-cafe-brown/50 shadow-lg">
              <span className="font-serif text-2xl font-semibold text-white">4.8</span>
              <div className="flex text-cafe-gold">
                {[1, 2, 3, 4, 5].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="text-cafe-muted ml-1">Google</span>
            </div>
            <div className="flex items-center gap-3 glass-panel px-6 py-3 rounded-full border border-cafe-brown/50 shadow-lg">
              <span className="font-serif text-2xl font-semibold text-white">1000+</span>
              <span className="text-cafe-muted">Happy Customers</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Infinite Scroll Carousel */}
      <div className="relative z-10 w-full overflow-hidden" 
           onMouseEnter={() => setIsHovered(true)} 
           onMouseLeave={() => setIsHovered(false)}
           onTouchStart={() => setIsHovered(true)}
           onTouchEnd={() => setIsHovered(false)}>
        
        {/* Left and Right Fade Gradients */}
        <div className="absolute top-0 left-0 bottom-0 w-16 md:w-48 bg-gradient-to-r from-cafe-dark to-transparent z-20 pointer-events-none"></div>
        <div className="absolute top-0 right-0 bottom-0 w-16 md:w-48 bg-gradient-to-l from-cafe-dark to-transparent z-20 pointer-events-none"></div>

        <div 
          ref={scrollRef}
          className="flex w-max"
          style={{ transform: `translateX(-${scrollPosition}px)` }}
        >
          {/* Duplicate array for seamless infinite scroll */}
          {[...testimonials, ...testimonials].map((t, i) => (
            <div 
              key={i}
              className="w-[300px] md:w-[450px] mx-4 md:mx-6 group"
            >
              <div className="glass-panel rounded-[2rem] p-8 md:p-10 border border-[#C89B6D]/10 hover:border-[#C89B6D]/30 hover:shadow-[0_0_40px_rgba(200,155,109,0.15)] transition-all duration-700 bg-gradient-to-br from-[#2e201c]/60 to-[#3B2A26]/80 hover:from-[#2e201c]/80 hover:to-[#2e201c] h-full flex flex-col justify-between relative overflow-hidden">
                
                {/* Subtle top glow on hover */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#C89B6D]/10 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

                <div>
                  <div className="flex items-center gap-1 text-cafe-gold mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-10 h-10 text-cafe-gold/20 mb-4 absolute top-6 right-6" />
                  <p className="font-serif text-lg md:text-xl text-cafe-cream leading-relaxed mb-10 italic">
                    "{t.quote}"
                  </p>
                </div>
                
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-cafe-brown">
                    <img src={t.avatar} alt={t.author || "Customer"} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="text-cafe-beige font-medium tracking-wide uppercase text-sm flex items-center gap-1">
                      {t.author}
                      <CheckCircle2 className="w-3.5 h-3.5 text-cafe-gold" />
                    </h4>
                    <span className="text-cafe-muted text-xs">{t.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
