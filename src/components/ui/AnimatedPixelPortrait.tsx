import { type MouseEvent, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';

const SEQUENCE_FRAMES = [
  {
    id: 'coding',
    src: '/harshith-pixel-typing.jpg',
    alt: `${PORTFOLIO_CONFIG.personal.name} coding on laptop`,
  },
  {
    id: 'yawning',
    src: '/harshith-pixel-yawning.jpg',
    alt: `${PORTFOLIO_CONFIG.personal.name} thinking and yawning`,
  },
  {
    id: 'idea',
    src: '/harshith-pixel-eureka.jpg',
    alt: `${PORTFOLIO_CONFIG.personal.name} getting an idea`,
  },
  {
    id: 'working',
    src: '/harshith-pixel-working.jpg',
    alt: `${PORTFOLIO_CONFIG.personal.name} working hard on laptop`,
  },
] as const;

export function AnimatedPixelPortrait() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [frameIndex, setFrameIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 20, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setFrameIndex((current) => {
        setPrevIndex(current);
        return (current + 1) % SEQUENCE_FRAMES.length;
      });
    }, 2400);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleNextFrame = () => {
    setPrevIndex(frameIndex);
    setFrameIndex((prev) => (prev + 1) % SEQUENCE_FRAMES.length);
  };

  const activeIndex = prefersReducedMotion ? 0 : frameIndex;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 700 }}
      className="relative shrink-0"
    >
      <motion.button
        type="button"
        onClick={handleNextFrame}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        aria-label={`Animated pixel portrait (${SEQUENCE_FRAMES[activeIndex].id}). Click to switch scene.`}
        className="relative block h-24 w-24 cursor-pointer rounded-2xl p-[2.5px] shadow-[0_14px_30px_-8px_rgba(58,36,20,0.34),4px_4px_0px_0px_rgba(92,58,33,0.24)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5A2B] sm:h-28 sm:w-28 dark:shadow-[0_16px_32px_-10px_rgba(0,0,0,0.65),4px_4px_0px_0px_rgba(217,155,82,0.24)]"
      >
        {/* Rotating border-beam glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden rounded-2xl bg-[#5C3A21]/25 dark:bg-[#D99B52]/25"
        >
          {!prefersReducedMotion && (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-[60%] bg-[conic-gradient(from_0deg,transparent_0deg_240deg,#C67D3B_295deg,#F2C58A_330deg,transparent_360deg)]"
            />
          )}
        </div>

        {/* Clean inner frame with stacked crossfade layers (zero unmount/flash) */}
        <div className="relative h-full w-full overflow-hidden rounded-[13.5px] border border-[#3B271E]/35 bg-[#F2EAE0] p-1 dark:border-[#D99B52]/30 dark:bg-[#261C16]">
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -1.5, 0],
                    scale: [1.01, 1.03, 1.01],
                  }
            }
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative h-full w-full overflow-hidden rounded-[10px]"
          >
            {SEQUENCE_FRAMES.map((frame, index) => {
              const isActive = index === activeIndex;
              const isPrev = index === prevIndex && prevIndex !== activeIndex;
              return (
                <motion.img
                  key={frame.id}
                  src={frame.src}
                  alt={frame.alt}
                  initial={false}
                  animate={{
                    opacity: isActive || isPrev ? 1 : 0,
                    scale: isActive ? 1 : 1.015,
                  }}
                  transition={{
                    opacity: {
                      duration: isActive ? 0.5 : 0,
                      ease: 'easeInOut',
                    },
                    scale: { duration: 0.5, ease: 'easeOut' },
                  }}
                  style={{ zIndex: isActive ? 2 : isPrev ? 1 : 0 }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              );
            })}
          </motion.div>
        </div>
      </motion.button>
    </div>
  );
}
