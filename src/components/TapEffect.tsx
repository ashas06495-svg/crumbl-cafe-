import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  rotation: number;
  scale: number;
}

export default function TapEffect() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Soft luxury colors for the tap effect
    const colors = [
      'text-[#C89B6D]', // Caramel Gold
      'text-[#F5E6D3]', // Cream Beige
      'text-[#8C6D5B]'  // Muted Coffee Brown
    ];
    
    let isMounted = true;

    const handlePointerDown = (e: PointerEvent) => {
      if (!isMounted) return;

      const newParticle = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: (Math.random() - 0.5) * 60, // -30 to 30 deg
        scale: 0.5 + Math.random() * 0.4, // 0.5 to 0.9 size variation
      };
      
      setParticles(prev => [...prev.slice(-10), newParticle]); // keep max 10 to ensure performance
      
      setTimeout(() => {
        if (isMounted) {
          setParticles(prev => prev.filter(p => p.id !== newParticle.id));
        }
      }, 900); // Remove slightly after animation ends
    };

    window.addEventListener('pointerdown', handlePointerDown);
    
    return () => {
      isMounted = false;
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      <AnimatePresence>
        {particles.map(p => (
          <motion.div
            key={p.id}
            initial={{ 
              opacity: 0, 
              scale: p.scale * 0.5, 
              x: p.x, 
              y: p.y, 
              rotate: p.rotation 
            }}
            animate={{ 
              opacity: [0, 0.7, 0], 
              scale: p.scale, 
              y: p.y - 60, 
              rotate: p.rotation + (p.rotation > 0 ? 30 : -30) 
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`absolute w-5 h-5 flex items-center justify-center -translate-x-1/2 -translate-y-1/2 ${p.color} drop-shadow-[0_0_10px_currentColor]`}
            style={{ top: 0, left: 0 }}
          >
            {/* Elegant Luxury Dessert Sparkle */}
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full opacity-90">
              <path d="M12 2C12 7.52 16.48 12 22 12C16.48 12 12 16.48 12 22C12 16.48 7.52 12 2 12C7.52 12 12 7.52 12 2Z" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
