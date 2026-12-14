import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  Briefcase,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  Moon,
  Search,
  Sun,
  UserCheck,
  X,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onDownloadResume: () => void;
  onOpenBot: () => void;
}

interface PaletteAction {
  id: string;
  label: string;
  group: 'Navigate' | 'Actions' | 'Social';
  icon: typeof Home;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onDownloadResume,
  onOpenBot,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const handleClose = useCallback(() => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const actions = useMemo<PaletteAction[]>(() => {
    const scrollTo = (id: string) => {
      handleClose();
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    };

    return [
      {
        id: 'act-ai-bot',
        label: "Ask about me (Harshith's assistant)",
        group: 'Actions',
        icon: Bot,
        run: () => {
          handleClose();
          onOpenBot();
        },
      },
      {
        id: 'nav-hero',
        label: 'Jump to Top / Hero',
        group: 'Navigate',
        icon: Home,
        run: () => scrollTo('hero'),
      },
      {
        id: 'nav-about',
        label: 'About Me & Summary',
        group: 'Navigate',
        icon: UserCheck,
        run: () => scrollTo('about'),
      },
      {
        id: 'nav-skills',
        label: 'Technical Skills',
        group: 'Navigate',
        icon: Code2,
        run: () => scrollTo('skills'),
      },
      {
        id: 'nav-experience',
        label: 'Work Experience (ACN Healthcare)',
        group: 'Navigate',
        icon: Briefcase,
        run: () => scrollTo('experience'),
      },
      {
        id: 'nav-projects',
        label: 'Professional Company Projects',
        group: 'Navigate',
        icon: FolderGit2,
        run: () => scrollTo('projects'),
      },
      {
        id: 'nav-personal',
        label: 'Personal Projects (Book Store)',
        group: 'Navigate',
        icon: FolderGit2,
        run: () => scrollTo('personal-projects'),
      },
      {
        id: 'nav-education',
        label: 'Education (MCA & BCA)',
        group: 'Navigate',
        icon: GraduationCap,
        run: () => scrollTo('education'),
      },
      {
        id: 'nav-contact',
        label: 'Contact & Message Form',
        group: 'Navigate',
        icon: Mail,
        run: () => scrollTo('contact'),
      },
      {
        id: 'act-resume',
        label: 'Download Resume (PDF)',
        group: 'Actions',
        icon: Download,
        run: () => {
          handleClose();
          onDownloadResume();
        },
      },
      {
        id: 'act-theme',
        label: `Switch to ${theme === 'dark' ? 'Warm Beige' : 'Dark Espresso'} Theme`,
        group: 'Actions',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          onToggleTheme();
          handleClose();
        },
      },
      {
        id: 'act-copy-email',
        label: `Copy Email (${PORTFOLIO_CONFIG.links.email})`,
        group: 'Actions',
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(PORTFOLIO_CONFIG.links.email);
          handleClose();
        },
      },
      {
        id: 'soc-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Social',
        icon: ExternalLink,
        run: () => {
          window.open(
            PORTFOLIO_CONFIG.links.linkedin,
            '_blank',
            'noopener,noreferrer'
          );
          handleClose();
        },
      },
      {
        id: 'soc-github',
        label: 'Open GitHub Profile',
        group: 'Social',
        icon: ExternalLink,
        run: () => {
          window.open(
            PORTFOLIO_CONFIG.links.github,
            '_blank',
            'noopener,noreferrer'
          );
          handleClose();
        },
      },
    ];
  }, [handleClose, onDownloadResume, onOpenBot, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const highlightedIndex =
    filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
        return;
      }
      if (filtered.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(
          (prev) => (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const item = filtered[highlightedIndex];
        if (item) item.run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, handleClose, filtered, highlightedIndex]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#1B120C]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border-2 border-[#5C3A21]/25 bg-[#FAF7F2] shadow-2xl dark:border-[#D99B52]/30 dark:bg-[#1B1410]"
          >
            <div className="flex items-center gap-3 border-b border-[#6E4F3A]/15 bg-[#F2EAE0] px-4 py-3.5 dark:border-[#D99B52]/18 dark:bg-[#241A14]">
              <Search className="h-4 w-4 text-[#8B5A2B] dark:text-[#D99B52]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Type a section, action, or ask about me..."
                className="w-full bg-transparent text-sm text-[#241914] placeholder-[#8E7461] outline-none dark:text-[#FAF4EC] dark:placeholder-[#9A8471]"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close quick navigation"
                className="rounded-lg p-1 text-[#6E4F3A] hover:text-[#241914] dark:text-[#CBB7A3] dark:hover:text-[#FAF4EC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#7A5B47] dark:text-[#CBB7A3]">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isHighlighted = idx === highlightedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isHighlighted}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        isHighlighted
                          ? 'bg-[#EFE4D6] text-[#241914] dark:bg-[#2D2119] dark:text-[#FAF4EC]'
                          : 'text-[#3B271E] hover:bg-[#EFE4D6] hover:text-[#241914] dark:text-[#E8D8C6] dark:hover:bg-[#2D2119] dark:hover:text-[#FAF4EC]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-[#8B5A2B] dark:text-[#D99B52]" />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-pixel text-[9px] uppercase tracking-wider text-[#8B6F5B] dark:text-[#CBB7A3]">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
