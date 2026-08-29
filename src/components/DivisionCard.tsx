import { useState, useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DivisionCardProps {
  number: string;
  name: string;
  category: string;
  description: string;
  services: string[];
  image: string;
}

export const DivisionCard = ({ number, name, category, description, services, image }: DivisionCardProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Clear toast after 3 seconds
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const handleLinkClick = (e: React.MouseEvent, type: string) => {
    e.stopPropagation();
    if (type === 'under-development') {
      e.preventDefault();
      setToastMessage('This feature is currently under development. Stay tuned!');
    }
  };

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        className="group relative block w-full overflow-hidden border border-white/10 bg-near-black cursor-pointer transition-all duration-500 hover:border-gold/30 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(201,162,39,0.15)] rounded-sm"
      >
        <div className="flex flex-col h-full min-h-[500px]">

          {/* Image Side */}
          <div className="w-full h-[250px] relative overflow-hidden shrink-0">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700 z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-near-black via-transparent to-transparent z-10" />
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[20%] group-hover:grayscale-0"
              loading="lazy"
            />
          </div>

          {/* Content Side */}
          <div className="w-full flex-1 p-6 md:p-8 flex flex-col relative z-10 bg-near-black">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gold font-heading text-lg tracking-widest">{number}</span>
                <ArrowUpRight
                  className="text-white/30 group-hover:text-gold transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  size={28}
                  strokeWidth={1.5}
                />
              </div>

              <h3 className="text-2xl md:text-3xl font-heading font-bold mb-2 group-hover:text-gold transition-colors duration-500">
                {name}
              </h3>
              <p className="text-gold/80 text-xs tracking-widest uppercase mb-6 font-medium">
                {category}
              </p>

              <p className="text-white/70 text-sm md:text-base leading-relaxed mb-6">
                {description}
              </p>
            </div>

            <div className="mt-6 opacity-100">
              <h4 className="text-xs font-semibold text-white mb-3 uppercase tracking-wider">Core Services</h4>
              <ul className="flex flex-col gap-y-2">
                {services.map((service, idx) => (
                  <li key={idx} className="text-white/60 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full shrink-0" />
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-near-black border border-white/10 rounded-xl overflow-hidden shadow-2xl z-10 flex flex-col"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors z-20 bg-black/50 p-2 rounded-full"
              >
                <X size={20} />
              </button>

              <div className="w-full h-48 relative overflow-hidden bg-black/50 flex items-center justify-center p-8">
                <div className="absolute inset-0 bg-gradient-to-t from-near-black to-transparent z-10" />
                <img
                  src={image}
                  alt={name}
                  className="w-full h-full object-contain relative z-0"
                />
              </div>

              <div className="p-8 pt-4 flex flex-col items-center text-center">
                <h3 className="text-2xl font-heading font-bold text-white mb-2">{name}</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-8">
                  {description}
                </p>

                <div className="flex flex-col gap-3 w-full max-w-xs">
                  {name === 'MNG Media' && (
                    <>
                      <a
                        href="https://discord.gg/c2NqKF2fM8"
                        target="_blank"
                        rel="noreferrer"
                        className="py-3 px-6 w-full rounded-md font-medium text-sm transition-all duration-300 bg-[#5865F2] text-white hover:bg-white"
                      >
                        Discord Server
                      </a>
                      <button
                        onClick={(e) => handleLinkClick(e, 'under-development')}
                        className="py-3 px-6 w-full rounded-md font-medium text-sm transition-all duration-300 bg-white/5 text-white hover:bg-white/10 border border-white/10"
                      >
                        Instagram
                      </button>
                      <button
                        onClick={(e) => handleLinkClick(e, 'under-development')}
                        className="py-3 px-6 w-full rounded-md font-medium text-sm transition-all duration-300 bg-white/5 text-white hover:bg-white/10 border border-white/10"
                      >
                        TikTok
                      </button>
                    </>
                  )}

                  {name === 'MNG Games' && (
                    <>
                      <a
                        href="https://discord.gg/c2NqKF2fM8"
                        target="_blank"
                        rel="noreferrer"
                        className="py-3 px-6 w-full rounded-md font-medium text-sm transition-all duration-300 bg-[#5865F2] text-white hover:bg-[#4752C4]"
                      >
                        Discord Server
                      </a>
                      <a
                        href="https://www.mngesports.my.id/login"
                        target="_blank"
                        rel="noreferrer"
                        className="py-3 px-6 w-full rounded-md font-medium text-sm transition-all duration-300 bg-white text-black hover:bg-white mt-1"
                      >
                        Website MNG Games
                      </a>
                    </>
                  )}

                  {name === 'MNG Store' && (
                    <>
                      <a
                        href="https://discord.gg/c2NqKF2fM8"
                        target="_blank"
                        rel="noreferrer"
                        className="py-3 px-6 w-full rounded-md font-medium text-sm transition-all duration-300 bg-[#5865F2] text-white hover:bg-white/10"
                      >
                        Discord Server
                      </a>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] px-4 w-full max-w-sm pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="bg-black/90 backdrop-blur-md border border-gold/30 px-6 py-4 rounded-xl shadow-2xl shadow-gold/10 flex items-center gap-4 pointer-events-auto"
            >
              <div className="w-2 h-2 rounded-full bg-gold animate-pulse shrink-0" />
              <span className="text-white text-sm font-medium tracking-wide leading-relaxed">{toastMessage}</span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
