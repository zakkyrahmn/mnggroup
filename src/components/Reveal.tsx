import { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  width?: 'fit-content' | '100%';
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export const Reveal = ({ children, width = '100%', delay = 0, direction = 'up' }: RevealProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  const getVariants = () => {
    const hiddenState = {
      opacity: 0,
      y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
      x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0,
    };

    return {
      hidden: direction === 'none' ? { opacity: 0 } : hiddenState,
      visible: {
        opacity: 1,
        y: 0,
        x: 0,
        transition: {
          duration: 0.8,
          delay: delay,
          ease: [0.16, 1, 0.3, 1], // easeOutExpo
        },
      },
    };
  };

  return (
    <div ref={ref} style={{ width, overflow: 'hidden', height: '100%' }}>
      <motion.div
        variants={getVariants()}
        initial="hidden"
        animate={controls}
        style={{ height: '100%' }}
      >
        {children}
      </motion.div>
    </div>
  );
};
