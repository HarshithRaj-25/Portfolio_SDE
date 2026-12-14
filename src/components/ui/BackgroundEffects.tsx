import { motion, useScroll, useSpring } from 'framer-motion';

export function BackgroundEffects() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Top Scroll Progress Indicator in Warm Copper / Espresso */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="no-print fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#5C3A21] via-[#C67D3B] to-[#8B5A2B] dark:from-[#D99B52] dark:via-[#F2C58A] dark:to-[#A86934]"
      />

      {/* Warm Paper & Pixel-Grid Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        {/* Crisp Half-White / Beige Split Wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F2] via-[#F5EFE6] to-[#FAF7F2] dark:from-[#140F0C] dark:via-[#18120E] dark:to-[#140F0C]" />

        {/* Subtle Engineering Grid + Pixel Dots */}
        <div
          className="bg-engineering-grid absolute inset-0 opacity-85"
          style={{
            maskImage:
              'radial-gradient(ellipse 85% 70% at 50% 18%, #000 38%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 70% at 50% 18%, #000 38%, transparent 100%)',
          }}
        />
        <div
          className="bg-pixel-dots absolute inset-0 opacity-50"
          style={{
            maskImage:
              'radial-gradient(ellipse 75% 60% at 70% 25%, #000 20%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 60% at 70% 25%, #000 20%, transparent 100%)',
          }}
        />

        {/* Warm Amber & Roasted Latte Glows */}
        <motion.div
          animate={{
            opacity: [0.45, 0.72, 0.45],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-36 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#E3D1BA]/60 via-[#D9B589]/35 to-[#F4E6D2]/60 blur-[110px] dark:from-[#8B5A2B]/22 dark:via-[#C67D3B]/14 dark:to-[#5C3A21]/18"
        />

        <div className="absolute right-[-8%] top-[40%] h-[380px] w-[380px] rounded-full bg-[#DFCBB2]/45 blur-[120px] dark:bg-[#8B5A2B]/14" />
        <div className="absolute bottom-[8%] left-[-6%] h-[360px] w-[360px] rounded-full bg-[#E8D9C5]/50 blur-[120px] dark:bg-[#A6662E]/12" />
      </div>
    </>
  );
}
