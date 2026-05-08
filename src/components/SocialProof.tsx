import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function SocialProof() {
  return (
    <section className="py-16 md:py-24 border-b border-[#C89B6D]/10 relative bg-[#2e201c] bg-grain">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-6"
          >
            <div className="flex -space-x-4">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="Customer" className="w-12 h-12 rounded-full border-2 border-[#2e201c] object-cover" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100" alt="Customer" className="w-12 h-12 rounded-full border-2 border-[#2e201c] object-cover" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" alt="Customer" className="w-12 h-12 rounded-full border-2 border-[#2e201c] object-cover" referrerPolicy="no-referrer" />
              <div className="w-12 h-12 rounded-full border-2 border-[#2e201c] bg-[#3B2A26] flex items-center justify-center text-[10px] font-semibold text-[#C89B6D] shadow-lg">
                1000+
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[#FFF8F1] font-medium">4.8</span>
                <div className="flex items-center text-[#C89B6D]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-[#F5E6D3]/60 text-sm flex items-center gap-2">
                Google Rating <span className="text-[#C89B6D]">•</span> Zomato 4.4
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-right"
          >
            <p className="font-serif text-2xl md:text-3xl italic text-[#FFF8F1] leading-relaxed pb-4">
              "Trusted Dessert Spot in Neemrana. <br className="hidden md:block"/> Perfect place for coffee and desserts."
            </p>
            <span className="text-[#F5E6D3]/60 text-sm uppercase tracking-[0.1em] font-light">— 1000+ Happy Customers</span>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
