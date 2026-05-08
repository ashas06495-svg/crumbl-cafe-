import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import Logo from './Logo';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Start exit animation after 3.5 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="fixed inset-0 z-[999] bg-[#3B2A26] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Subtle grain texture */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGZpbHRlciBpZD0ibgiPjxmZVR1cmJ1bGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIwLjciIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjbikiIG9wYWNpdHk9IjAuMjUiLz48L3N2Zz4=')]"></div>

          {/* Ambient Lighting / Light Leaks */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.4, scale: 1.2 }}
            transition={{ duration: 4, ease: "easeOut" }}
            className="absolute top-1/4 left-1/4 w-[60vh] h-[60vh] bg-[#C89B6D] rounded-full blur-[100px] pointer-events-none mix-blend-screen"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 0.3, scale: 0.8 }}
            transition={{ duration: 4, ease: "easeOut" }}
            className="absolute bottom-1/4 right-1/4 w-[50vh] h-[50vh] bg-[#F5E6D3] rounded-full blur-[120px] pointer-events-none mix-blend-screen"
          />

          {/* Floating warm particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  opacity: 0, 
                  y: '100%', 
                  x: `${Math.random() * 100}%` 
                }}
                animate={{ 
                  opacity: [0, 0.5, 0], 
                  y: '-10%', 
                  x: `${Math.random() * 100}%` 
                }}
                transition={{ 
                  duration: 3 + Math.random() * 2, 
                  delay: Math.random() * 1.5,
                  ease: "linear",
                  repeat: Infinity
                }}
                className="absolute w-1 h-1 bg-[#C89B6D] rounded-full blur-[1px]"
              />
            ))}
          </div>

          {/* Steam Effect */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(20px)' }}
              animate={{ opacity: 0.08, y: -60, filter: 'blur(30px)' }}
              transition={{ duration: 4.5, ease: "easeOut" }}
              className="w-64 h-64 bg-[#F5E6D3] rounded-full mix-blend-screen"
            />
            <motion.div
              initial={{ opacity: 0, y: 30, x: -20, filter: 'blur(25px)' }}
              animate={{ opacity: 0.06, y: -70, x: 20, filter: 'blur(40px)' }}
              transition={{ duration: 4.5, delay: 0.5, ease: "easeOut" }}
              className="w-48 h-64 bg-[#FFF8F1] rounded-full mix-blend-screen absolute"
            />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Logo Reveal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <Logo className="text-[#FFF8F1]" iconSize={56} />
            </motion.div>

            {/* Intro Text */}
            <motion.div
               initial={{ opacity: 0, filter: 'blur(4px)' }}
               animate={{ opacity: 1, filter: 'blur(0px)' }}
               transition={{ duration: 1.2, delay: 1.5, ease: "easeOut" }}
               className="h-6 overflow-hidden mb-12"
            >
              <motion.p 
                className="font-serif text-[#F5E6D3] text-sm md:text-base tracking-[0.2em] uppercase font-light italic"
              >
                Freshly Baked Comfort...
              </motion.p>
            </motion.div>

            {/* Progress Line */}
            <div className="w-48 md:w-64 h-[1px] bg-[#C89B6D]/20 relative overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 2.5, delay: 0.8, ease: "easeInOut" }}
                className="absolute top-0 bottom-0 left-0 w-full bg-gradient-to-r from-transparent via-[#C89B6D] to-transparent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
