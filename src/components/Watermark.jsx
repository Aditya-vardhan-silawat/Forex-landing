import React from 'react';
import { cn } from '../utils/cn';

/**
 * Watermark Component
 * @param {string} text - The text to display as watermark
 * @param {boolean} repeat - Whether to repeat the text across the background
 * @param {number} opacity - Opacity level (0 to 100)
 * @param {string} className - Additional CSS classes
 */
const Watermark = ({ 
  text = "©ADVANSAL For testing purpose", 
  repeat = false, 
  opacity = 5,
  className 
}) => {
  const opacityClass = `opacity-[${opacity}%]`;
  
  if (repeat) {
    return (
      <div className={cn(
        "fixed inset-0 z-0 pointer-events-none select-none overflow-hidden flex flex-wrap gap-20 p-10 justify-center items-center",
        className
      )}>
        {[...Array(24)].map((_, i) => (
          <span 
            key={i} 
            className="text-4xl md:text-5xl font-black uppercase tracking-[0.2em] text-white/10 -rotate-12 whitespace-nowrap"
            style={{ opacity: opacity / 100 }}
          >
            {text}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className={cn(
      "fixed inset-0 z-0 pointer-events-none select-none overflow-hidden flex justify-center items-center",
      className
    )}>
      <span 
        className="text-6xl md:text-[10rem] font-black uppercase tracking-[0.1em] text-white/10 -rotate-12 whitespace-nowrap text-center"
        style={{ opacity: opacity / 100 }}
      >
        {text}
      </span>
    </div>
  );
};

export default Watermark;
