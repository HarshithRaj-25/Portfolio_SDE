import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Command, Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenBot: () => void;
}

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenBot,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="no-print fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary Navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-3.5 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'border-[#6E4F3A]/26 bg-[#FFFDF9]/95 shadow-[0_14px_34px_-10px_rgba(58,36,20,0.24)] backdrop-blur-xl dark:border-[#D99B52]/20 dark:bg-[#1B1410]/90 dark:shadow-black/50'
            : 'border-[#6E4F3A]/20 bg-[#FFFDF9]/85 shadow-[0_8px_24px_-10px_rgba(58,36,20,0.16)] backdrop-blur-md dark:border-[#D99B52]/15 dark:bg-[#18120E]/75 dark:shadow-none'
        }`}
      >
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="group flex items-center gap-2.5 rounded-xl py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5A2B]"
        >
          <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border-2 border-[#5C3A21] bg-[#F2EAE0] shadow-[2px_2px_0px_0px_rgba(139,90,43,0.4)] transition-transform duration-300 group-hover:scale-105 dark:border-[#D99B52]/60 dark:bg-[#261C16]">
            <img
              src={PORTFOLIO_CONFIG.personal.avatarUrl}
              alt={PORTFOLIO_CONFIG.personal.name}
              className="h-full w-full object-cover object-top"
              style={{ imageRendering: 'pixelated' }}
            />
            <span className="animate-beam-scan pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-tight text-[#241914] dark:text-[#FAF4EC]">
              {PORTFOLIO_CONFIG.personal.name}
            </span>
            <span className="hidden font-mono text-[10px] text-[#7A5B47] sm:block dark:text-[#CBB7A3]">
              {PORTFOLIO_CONFIG.personal.designation}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5A2B] ${
                    isActive
                      ? 'text-[#FAF7F2] dark:text-[#16100C]'
                      : 'text-[#5E493D] hover:text-[#241914] dark:text-[#CBB7A3] dark:hover:text-[#FAF4EC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-[#5C3A21] dark:bg-[#D99B52]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Ask about me Bot Quick Button */}
          <button
            type="button"
            onClick={onOpenBot}
            className="hidden items-center gap-1.5 rounded-xl border border-[#8B5A2B]/30 bg-[#F2EAE0] px-2.5 py-1.5 text-xs font-semibold text-[#5C3A21] transition-colors hover:bg-[#E7D9C6] sm:inline-flex dark:border-[#D99B52]/30 dark:bg-[#281E17] dark:text-[#F2C58A] dark:hover:bg-[#35271E]"
          >
            <Bot className="h-3.5 w-3.5" />
            <span>Ask about me</span>
          </button>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick command palette"
            className="hidden items-center gap-2 rounded-xl border border-[#6E4F3A]/20 bg-[#FAF7F2] px-2.5 py-1.5 text-xs font-medium text-[#5E493D] transition-colors hover:border-[#8B5A2B]/50 hover:text-[#241914] md:inline-flex dark:border-[#D99B52]/20 dark:bg-[#211812] dark:text-[#CBB7A3] dark:hover:text-[#FAF4EC]"
          >
            <Command className="h-3.5 w-3.5" />
            <kbd className="rounded bg-[#EFE6D8] px-1.5 py-0.5 font-mono text-[10px] text-[#5C3A21] dark:bg-[#2E221A] dark:text-[#E8C9A0]">
              Ctrl K
            </kbd>
          </button>

          {/* Theme Toggle (Warm Beige <-> Dark Espresso) */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'warm beige' : 'dark espresso'} theme`}
            title={`Switch to ${theme === 'dark' ? 'warm beige' : 'dark espresso'} theme`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#6E4F3A]/22 bg-[#FFFDF9] text-[#5C3A21] transition-all hover:border-[#8B5A2B] hover:bg-[#F2EAE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5A2B] dark:border-[#D99B52]/25 dark:bg-[#241A14] dark:text-[#F2C58A] dark:hover:bg-[#32241C]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="h-4 w-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#6E4F3A]/22 bg-[#FFFDF9] text-[#5C3A21] transition-colors hover:border-[#8B5A2B] lg:hidden dark:border-[#D99B52]/25 dark:bg-[#241A14] dark:text-[#F2C58A]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-[#6E4F3A]/20 bg-[#FFFDF9]/95 p-3 shadow-xl backdrop-blur-xl lg:hidden dark:border-[#D99B52]/20 dark:bg-[#1B1410]/95"
          >
            <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#5C3A21] text-[#FAF7F2] dark:bg-[#D99B52] dark:text-[#16100C]'
                          : 'text-[#4A362B] hover:bg-[#F2EAE0] dark:text-[#E8D8C6] dark:hover:bg-[#2A2019]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBot();
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#8B5A2B]/30 bg-[#F2EAE0] px-3 py-2 text-xs font-semibold text-[#5C3A21] dark:border-[#D99B52]/30 dark:bg-[#281E17] dark:text-[#F2C58A]"
              >
                <Bot className="h-3.5 w-3.5" />
                <span>Ask about me</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommandPalette();
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#6E4F3A]/20 bg-[#FAF7F2] px-3 py-2 text-xs font-medium text-[#5E493D] dark:border-[#D99B52]/20 dark:bg-[#221913] dark:text-[#CBB7A3]"
              >
                <Command className="h-3.5 w-3.5" />
                <span>Quick Nav</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
