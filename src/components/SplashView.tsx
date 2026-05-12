import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Shirt, ShoppingBag, Stars, Bookmark, Share2 } from 'lucide-react';

interface SplashProps {
  onComplete: () => void;
}

export const SplashView: React.FC<SplashProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(2), 2500),
      setTimeout(() => setStep(3), 5000),
      setTimeout(() => onComplete(), 9000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-surface flex items-center justify-center overflow-hidden silk-texture">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-center"
          >
            <h1 className="font-serif text-5xl md:text-7xl tracking-[0.2em] uppercase text-muse-olive mb-4">MuseFIT</h1>
            <p className="font-sans text-lg text-outline tracking-widest uppercase opacity-80">A brain to your existing wardrobe</p>
            <motion.div 
              className="w-16 h-[0.5px] bg-muse-gold mt-12 mx-auto"
              initial={{ width: 0 }}
              animate={{ width: 64 }}
              transition={{ delay: 0.5, duration: 1 }}
            />
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center text-center px-6"
          >
            <div className="mb-12 relative">
              <motion.div 
                className="w-24 h-24 border border-muse-gold/30 rounded-full flex items-center justify-center"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="text-muse-gold" size={40} strokeWidth={1} />
              </motion.div>
              <motion.div 
                className="absolute -inset-4 border border-muse-gold/10 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <p className="font-serif text-3xl md:text-4xl italic text-muse-olive">Analyzing your wardrobe...</p>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full max-w-4xl px-10 flex flex-col items-center"
          >
            <div className="absolute inset-0 pointer-events-none">
               {[Shirt, ShoppingBag].map((Icon, idx) => (
                 <motion.div
                   key={idx}
                   className="absolute"
                   initial={{ opacity: 0, y: 100 }}
                   animate={{ opacity: [0, 1, 0.8], y: idx === 0 ? [-20, 0, -10] : [20, 0, 10] }}
                   transition={{ duration: 3, repeat: Infinity, repeatType: "mirror" }}
                   style={{ 
                     top: idx === 0 ? "20%" : "60%", 
                     left: idx === 0 ? "15%" : "75%",
                     transform: `rotate(${idx === 0 ? -15 : 15}deg)`
                   }}
                 >
                   <div className="w-32 h-40 bg-surface-container-high rounded-xl shadow-luxury flex items-center justify-center border border-outline-variant/30 backdrop-blur-sm">
                      <Icon size={48} className="text-primary/20" strokeWidth={1} />
                   </div>
                 </motion.div>
               ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-center mb-12"
            >
              <p className="font-sans text-xl text-on-surface-variant tracking-[0.1em] uppercase">Turning pieces into perfect outfits</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md bg-white rounded-2xl shadow-luxury overflow-hidden border border-muse-gold/20"
            >
              <div className="relative h-[500px]">
                <img 
                  src="https://lh3.googleusercontent.com/aida/ADBb0ujbxUmZF2LoNZI71Bvr0zMZb8ui14voSC1JPhEgG4ZlF_1iU7GL654cacAnqbIDHz6eoKCfQCxWxAkLUHehS5e4KjmIFEd423GiZjN5JZ3mVz5r818crECWnPC_sZL3xAUDDnfGy8FQrdvB-4OiKROvxcDzMchiircD3IKQp42tfXaLuZz5Ul7nWYv0XfSk5ani23U5fP0PwVhM_tDxc3J95FX0pG2h4729D2mddxr4cbtdw2bS6C9ly95LZx8G-JRe1YW-9A2Z"
                  className="w-full h-full object-cover"
                  alt="Curated look"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2">
                  <Stars size={16} className="text-muse-gold fill-muse-gold" />
                  <span className="font-sans text-xs font-semibold uppercase tracking-wider text-muse-gold">Muse AI Curated</span>
                </div>
              </div>
              <div className="p-8 bg-surface-container-low border-t border-muse-gold/10">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="font-serif text-2xl text-muse-olive">The Heritage Ensemble</h4>
                  <Bookmark size={20} className="text-on-surface-variant cursor-pointer hover:text-muse-gold transition-colors" />
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 py-4 bg-muse-olive text-white font-sans text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-muse-olive/90 transition-all gold-shimmer">
                    Enter Atelier
                  </button>
                  <button className="px-5 py-4 border border-muse-olive/20 flex items-center justify-center text-muse-olive hover:bg-muse-olive/5 transition-colors">
                    <Share2 size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
