import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal } = useCart();

  const handleCheckout = () => {
    const phoneNumber = "917073713239";
    let message = "Hello Crumbl Patisserie & Cafe,\nI would like to place an order.\n\nItems:\n";
    
    cartItems.forEach(item => {
      message += `- ${item.title} × ${item.quantity}\n`;
    });
    
    message += `\nTotal Amount: ₹${cartTotal}\n\nPlease confirm availability and delivery/pickup details.`;
    
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-[#2B1E1A]/80 backdrop-blur-md z-[100]"
          />
          
          {/* Cart Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#2e201c] bg-grain border-l border-[#C89B6D]/20 shadow-2xl z-[101] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#C89B6D]/10">
              <div className="flex items-center gap-3 text-[#FFF8F1]">
                <ShoppingBag className="w-6 h-6 text-[#C89B6D]" />
                <h2 className="font-serif text-2xl">Your Order</h2>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-[#F5E6D3]/60 hover:text-[#FFF8F1] transition-colors p-2 rounded-full hover:bg-[#C89B6D]/10"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-[#F5E6D3]/40">
                  <ShoppingBag className="w-16 h-16 mb-4 opacity-50" />
                  <p className="text-lg font-light tracking-wide">Your cart is empty</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 text-[#C89B6D] hover:text-[#FFF8F1] transition-colors uppercase tracking-widest text-sm font-medium"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    key={item.id} 
                    className="flex gap-4 p-4 rounded-2xl bg-[#3B2A26]/40 border border-[#C89B6D]/10 hover:border-[#C89B6D]/30 transition-colors"
                  >
                    <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 relative shadow-md">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover sepia-[.15]" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E1A]/80 to-transparent"></div>
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between gap-2">
                        <h3 className="text-[#FFF8F1] font-medium line-clamp-2 md:line-clamp-1 leading-snug">{item.title}</h3>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#F5E6D3]/40 hover:text-red-400 transition-colors p-1 shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[#C89B6D] font-medium">₹{item.price * item.quantity}</span>
                        <div className="flex items-center gap-3 bg-[#2B1E1A]/60 border border-[#C89B6D]/20 rounded-full px-2 py-1">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="text-[#F5E6D3] hover:text-[#C89B6D] transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-[#FFF8F1] text-sm w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="text-[#F5E6D3] hover:text-[#C89B6D] transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-[#C89B6D]/10 bg-[#3B2A26]/60 backdrop-blur-md">
                <div className="flex justify-between items-end mb-6 text-[#FFF8F1]">
                  <span className="text-[#F5E6D3]/60 uppercase tracking-widest text-xs font-light">Total Amount</span>
                  <span className="font-serif text-3xl text-[#C89B6D]">₹{cartTotal}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-[#C89B6D] hover:bg-[#FFF8F1] text-[#2B1E1A] py-4 rounded-full font-semibold uppercase tracking-widest text-sm transition-all shadow-[0_0_20px_rgba(200,155,109,0.2)] hover:shadow-[0_0_30px_rgba(200,155,109,0.4)] flex items-center justify-center gap-3"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Order on WhatsApp
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
