import { useState, useEffect } from 'react';
import { Button } from './Button';
import { cn } from '../utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none',
        isScrolled ? 'pt-6' : 'pt-0'
      )}
    >
      <div
        className={cn(
          'pointer-events-auto transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden flex items-center',
          isScrolled
            ? 'w-[90%] md:w-[320px] h-16 bg-near-black/80 backdrop-blur-md border border-white/10 rounded-full shadow-2xl px-6'
            : 'w-full h-24 md:h-32 bg-transparent border-transparent rounded-none px-6 md:px-12'
        )}
      >
        <div className="w-full h-full relative flex items-center">
          {/* Animated Logo Container */}
          <motion.div
            className="absolute flex items-center"
            initial={false}
            animate={{
              left: isScrolled ? "50%" : "0%",
              x: isScrolled ? "-50%" : "0%",
            }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <AnimatePresence mode="popLayout">
              {!isScrolled ? (
                <motion.a
                  key="logo-img"
                  href="#home"
                  initial={{ opacity: 0, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center"
                >
                  <img
                    src="images/MNG-WHITE-NOBG.png"
                    alt="MNG Group"
                    className="h-16 md:h-20 object-contain"
                  />
                </motion.a>
              ) : (
                <motion.a
                  key="logo-text"
                  href="#home"
                  initial={{ opacity: 0, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.3 }}
                  className="text-xl md:text-2xl font-heading font-bold tracking-tight text-white hover:text-gold transition-colors whitespace-nowrap block"
                >
                  MNG <span className="text-lg md:text-xl text-white/50">GROUP</span>
                </motion.a>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right CTA */}
          <AnimatePresence>
            {!isScrolled && (
              <motion.div
                initial={{ opacity: 0, filter: 'blur(4px)', x: 20 }}
                animate={{ opacity: 1, filter: 'blur(0px)', x: 0 }}
                exit={{ opacity: 0, filter: 'blur(4px)', x: 20 }}
                transition={{ duration: 0.3 }}
                className="absolute right-0 flex items-center"
              >
                <Button size="sm" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                  Let's Talk
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};


