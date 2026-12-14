import { type MouseEvent, type ReactNode, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  delay?: number;
  interactive?: boolean;
  onClick?: () => void;
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(166, 102, 46, 0.12)',
  delay = 0,
  interactive = false,
  onClick,
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={divRef}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={interactive ? { y: -3 } : undefined}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl border border-[#6E4F3A]/22 bg-[#FFFDF9]/95 shadow-[0_14px_34px_-10px_rgba(58,36,20,0.2),0_4px_12px_-2px_rgba(58,36,20,0.09)] backdrop-blur-md transition-all duration-300 hover:border-[#8B5A2B]/55 hover:shadow-[0_22px_48px_-12px_rgba(58,36,20,0.28),0_8px_18px_-4px_rgba(139,90,43,0.16)] dark:border-[#E6D5C1]/14 dark:bg-[#1D1612]/90 dark:shadow-[0_14px_32px_-12px_rgba(0,0,0,0.55)] dark:hover:border-[#D99B52]/40 ${
        interactive ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {/* Tactile Pixel Corner Accents */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2 top-2 h-1.5 w-1.5 bg-[#8B5A2B]/25 transition-colors duration-300 group-hover:bg-[#C67D3B] dark:bg-[#D99B52]/25 dark:group-hover:bg-[#D99B52]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-2 h-1.5 w-1.5 bg-[#8B5A2B]/25 transition-colors duration-300 group-hover:bg-[#C67D3B] dark:bg-[#D99B52]/25 dark:group-hover:bg-[#D99B52]"
      />

      {/* Interactive Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(460px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 45%)`,
        }}
      />

      {/* Top Hairline Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#C67D3B]/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
