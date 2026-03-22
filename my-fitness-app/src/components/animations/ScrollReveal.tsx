import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  scale?: number;
  className?: string;
}

const ScrollReveal = ({ 
  children, 
  delay = 0, 
  duration = 0.6, 
  y = 20, 
  x = 0, 
  scale = 1,
  className = "" 
}: ScrollRevealProps) => {
  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        y: y, 
        x: x, 
        scale: scale 
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        x: 0, 
        scale: 1 
      }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.21, 0.47, 0.32, 0.98], // Custom cubic-bezier for smooth reveal
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
