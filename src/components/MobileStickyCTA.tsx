import { motion } from 'motion/react';
import { ShoppingBag, MessageCircle, Phone, MapPin } from 'lucide-react';

export default function MobileStickyCTA() {
  const phoneNumber = "917073713239";
  const whatsappMsg = "Hello Crumbl Patisserie & Cafe, I would like to place an order.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMsg)}`;
  const mapsUrl = "https://maps.google.com/?q=Crumbl+Patisserie+&+Cafe,+Shop+no+-143,+RIICO+Shopping+Complex,+Court+Road,+near+Cambay+Hotel,+Neemrana,+Rajasthan+301705";

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden pb-safe"
    >
      <div className="bg-[#3B2A26]/85 backdrop-blur-xl border-t border-[#C89B6D]/20 shadow-[0_-10px_40px_rgba(59,42,38,0.5)] px-4 py-3 flex justify-between items-center relative overflow-hidden">
        
        {/* Soft top border glow */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C89B6D]/50 to-transparent"></div>

        <a 
          href="#menu" 
          className="flex flex-col items-center justify-center gap-1.5 flex-1 relative group"
        >
          <div className="absolute -inset-2 bg-gradient-to-b from-[#C89B6D]/20 to-transparent opacity-0 rounded-xl transition-opacity group-active:opacity-100"></div>
          <div className="w-10 h-10 rounded-full bg-[#C89B6D]/15 flex items-center justify-center shadow-[0_0_15px_rgba(200,155,109,0.15)] relative">
            <ShoppingBag className="w-5 h-5 text-[#C89B6D]" />
            <div className="absolute inset-0 rounded-full border border-[#C89B6D]/30"></div>
          </div>
          <span className="text-[10px] font-medium text-[#C89B6D] uppercase tracking-widest whitespace-nowrap">Order</span>
        </a>

        <a 
          href={whatsappUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1.5 flex-1 relative group"
        >
          <div className="absolute -inset-2 bg-gradient-to-b from-[#25D366]/10 to-transparent opacity-0 rounded-xl transition-opacity group-active:opacity-100"></div>
          <MessageCircle className="w-6 h-6 text-[#F5E6D3] opacity-80" />
          <span className="text-[10px] text-[#F5E6D3] opacity-80 uppercase tracking-widest">WhatsApp</span>
        </a>

        <a 
          href={`tel:+${phoneNumber}`}
          className="flex flex-col items-center justify-center gap-1.5 flex-1 relative group"
        >
           <div className="absolute -inset-2 bg-gradient-to-b from-[#F5E6D3]/10 to-transparent opacity-0 rounded-xl transition-opacity group-active:opacity-100"></div>
          <Phone className="w-6 h-6 text-[#F5E6D3] opacity-80" />
          <span className="text-[10px] text-[#F5E6D3] opacity-80 uppercase tracking-widest">Call</span>
        </a>

        <a 
          href={mapsUrl}
          target="_blank" 
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1.5 flex-1 relative group"
        >
           <div className="absolute -inset-2 bg-gradient-to-b from-[#F5E6D3]/10 to-transparent opacity-0 rounded-xl transition-opacity group-active:opacity-100"></div>
          <MapPin className="w-6 h-6 text-[#F5E6D3] opacity-80" />
          <span className="text-[10px] text-[#F5E6D3] opacity-80 uppercase tracking-widest">Directions</span>
        </a>

      </div>
    </motion.div>
  );
}
