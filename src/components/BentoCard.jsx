import React from 'react';
import { motion } from 'framer-motion';
import { cn } from './classNames';

export function BentoCard({ 
  className, 
  children, 
  drag = false, 
  initial = { opacity: 0, y: 20, scale: 0.97 }, 
  animate = { opacity: 1, y: 0, scale: 1 }, 
  ...props 
}) {
  return (
    <motion.div
      drag={drag}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.2}
      className={cn(
        "relative bg-[#141414] border border-[#242424] rounded-[18px] p-[22px] overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_12px_40px_rgba(0,0,0,0.5)] hover:scale-[1.005] group",
        drag ? "cursor-grab active:cursor-grabbing" : "",
        className
      )}
      initial={initial}
      animate={animate}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      <div className="w-full h-full relative z-10">
        {children}
      </div>
    </motion.div>
  );
}
