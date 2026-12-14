import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Download,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { AnimatedPixelPortrait } from './ui/AnimatedPixelPortrait';
import { GitHubIcon, LinkedInIcon } from './ui/BrandIcons';
import { PixelComputerVisual } from './ui/PixelComputerVisual';

interface HeroProps {
  onDownloadResume: () => void;
  onOpenBot: () => void;
}

const FOCUS_ROTATION = [
  'C#, ASP.NET, .NET Core & RESTful Web APIs',
  'SQL Server, T-SQL, Stored Procedures & JSON',
  'Query Tuning, Indexing & Execution Plan Analysis',
  'Healthcare RCM & Enterprise Workflow Systems',
];

export function Hero({ onDownloadResume, onOpenBot }: HeroProps) {
  const [focusIndex, setFocusIndex] = useState(0);

  useEffect(() => {
    const focusTimer = setInterval(() => {
      setFocusIndex((prev) => (prev + 1) % FOCUS_ROTATION.length);
    }, 3000);
    return () => clearInterval(focusTimer);
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Content Column */}
        <div className="lg:col-span-6">
          {/* Pixel Profile Avatar + Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex items-center gap-4"
          >
            <AnimatedPixelPortrait />

            <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
              <div className="inline-flex max-w-full items-center gap-2.5 rounded-xl border border-[#8B5A2B]/30 bg-[#FFFDF9]/90 px-3 py-1.5 text-xs font-medium text-[#4A362B] shadow-[3px_3px_0px_0px_rgba(92,58,33,0.12)] backdrop-blur-md dark:border-[#D99B52]/30 dark:bg-[#221913] dark:text-[#E8D8C6]">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping bg-emerald-600 opacity-75 dark:bg-emerald-400" />
                  <span className="relative inline-flex h-2.5 w-2.5 bg-emerald-600 dark:bg-emerald-400" />
                </span>
                <span className="truncate sm:whitespace-normal">
                  {PORTFOLIO_CONFIG.personal.availabilityBadge}
                </span>
              </div>
              <span className="font-pixel text-[10px] tracking-wider text-[#8B5A2B] dark:text-[#D99B52]">
                {PORTFOLIO_CONFIG.personal.location.toUpperCase()}
              </span>
            </div>
          </motion.div>

          {/* Main Introduction Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-extrabold tracking-tight text-[#241914] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] dark:text-[#FAF4EC]"
          >
            Hi, I&apos;m{' '}
            <span className="animate-gradient-text bg-gradient-to-r from-[#5C3A21] via-[#B4692E] to-[#8B5A2B] bg-clip-text text-transparent dark:from-[#F2C58A] dark:via-[#D99B52] dark:to-[#FCE1BA]">
              {PORTFOLIO_CONFIG.personal.name}.
            </span>
          </motion.h1>

          {/* Professional Title */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-lg font-semibold text-[#4A362B] sm:text-xl dark:text-[#E8D8C6]"
          >
            {PORTFOLIO_CONFIG.personal.heroTitle}
          </motion.p>

          {/* Animated Focus Ticker */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="mt-3 flex h-7 items-center gap-2 overflow-hidden text-sm font-medium text-[#8B5A2B] dark:text-[#D99B52]"
          >
            <Sparkles className="h-4 w-4 shrink-0" />
            <AnimatePresence mode="wait">
              <motion.span
                key={FOCUS_ROTATION[focusIndex]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="font-mono text-xs sm:text-sm"
              >
                {FOCUS_ROTATION[focusIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* Short Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#5E493D] sm:text-[17px] dark:text-[#CBB7A3]"
          >
            {PORTFOLIO_CONFIG.personal.heroIntro}
          </motion.p>

          {/* Primary CTAs + Ask AI Trigger */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.button
              type="button"
              onClick={scrollToProjects}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl border-2 border-[#3B271E] bg-[#3B271E] px-5 py-3 text-sm font-semibold text-[#FAF7F2] shadow-[4px_4px_0px_0px_rgba(139,90,43,0.4)] transition-all hover:bg-[#5C3A21] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5A2B] dark:border-[#D99B52] dark:bg-[#D99B52] dark:text-[#16100C] dark:hover:bg-[#E7B675]"
            >
              <span className="animate-beam-scan pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>

            <motion.a
              href={PORTFOLIO_CONFIG.links.resumePdfPath}
              download={PORTFOLIO_CONFIG.links.resumeFileName}
              onClick={(e) => {
                e.preventDefault();
                onDownloadResume();
              }}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#6E4F3A]/30 bg-[#FFFDF9] px-5 py-3 text-sm font-semibold text-[#3B271E] shadow-[0_8px_20px_-6px_rgba(62,38,20,0.22),3px_3px_0px_0px_rgba(92,58,33,0.14)] transition-all hover:border-[#8B5A2B] hover:bg-[#F2EAE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5A2B] dark:border-[#D99B52]/30 dark:bg-[#221913] dark:text-[#FAF4EC] dark:hover:bg-[#2D2119]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={onOpenBot}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl border border-[#8B5A2B]/35 bg-[#EFE6D8] px-4 py-3 text-sm font-semibold text-[#5C3A21] shadow-[0_8px_20px_-6px_rgba(62,38,20,0.2)] transition-all hover:bg-[#E5D6C1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5A2B] dark:border-[#D99B52]/35 dark:bg-[#2A1F18] dark:text-[#F2C58A] dark:hover:bg-[#382920] dark:shadow-none"
            >
              <Bot className="h-4 w-4" />
              <span>Ask about me</span>
            </motion.button>
          </motion.div>

          {/* Social Links & Quick Meta */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.44 }}
            className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#6E4F3A]/15 pt-6 dark:border-[#D99B52]/15"
          >
            <div className="flex items-center gap-2.5">
              <a
                href={PORTFOLIO_CONFIG.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#6E4F3A]/22 bg-[#FFFDF9] text-[#4A362B] shadow-[0_4px_12px_-4px_rgba(58,36,20,0.18)] transition-all hover:-translate-y-0.5 hover:border-[#8B5A2B] hover:bg-[#F2EAE0] dark:border-[#D99B52]/25 dark:bg-[#221913] dark:text-[#E8D8C6] dark:shadow-none"
              >
                <GitHubIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={PORTFOLIO_CONFIG.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#6E4F3A]/22 bg-[#FFFDF9] text-[#4A362B] shadow-[0_4px_12px_-4px_rgba(58,36,20,0.18)] transition-all hover:-translate-y-0.5 hover:border-[#8B5A2B] hover:bg-[#F2EAE0] dark:border-[#D99B52]/25 dark:bg-[#221913] dark:text-[#E8D8C6] dark:shadow-none"
              >
                <LinkedInIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={`mailto:${PORTFOLIO_CONFIG.links.email}`}
                aria-label="Send Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#6E4F3A]/22 bg-[#FFFDF9] text-[#4A362B] shadow-[0_4px_12px_-4px_rgba(58,36,20,0.18)] transition-all hover:-translate-y-0.5 hover:border-[#8B5A2B] hover:bg-[#F2EAE0] dark:border-[#D99B52]/25 dark:bg-[#221913] dark:text-[#E8D8C6] dark:shadow-none"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>

            <span className="hidden h-5 w-px bg-[#6E4F3A]/20 sm:block dark:bg-[#D99B52]/20" />

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E4F3A] dark:text-[#CBB7A3]">
              <span className="rounded-md border border-[#8B5A2B]/20 bg-[#F2EAE0] px-2.5 py-1 font-pixel text-[10px] dark:border-[#D99B52]/20 dark:bg-[#241B15]">
                1+ YR EXP
              </span>
              <span className="rounded-md border border-[#8B5A2B]/20 bg-[#F2EAE0] px-2.5 py-1 font-mono text-[11px] dark:border-[#D99B52]/20 dark:bg-[#241B15]">
                Bengaluru, IN
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Animated Pixel Laptop & Computer Rig */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <PixelComputerVisual />
        </motion.div>
      </div>
    </section>
  );
}
