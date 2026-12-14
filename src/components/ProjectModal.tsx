import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  CheckCircle2,
  Database,
  Layers,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { CompanyProject } from '../data/portfolio';

interface ProjectModalProps {
  project: CompanyProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1B120C]/65 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-[#5C3A21]/25 bg-[#FAF7F2] p-6 shadow-2xl sm:p-8 dark:border-[#D99B52]/30 dark:bg-[#1B1410]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#8B5A2B]/25 bg-[#F2EAE0] px-3 py-1 text-xs font-semibold text-[#5C3A21] dark:border-[#D99B52]/25 dark:bg-[#2A1F18] dark:text-[#F2C58A]">
                  <Database className="h-3.5 w-3.5" />
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-[#241914] dark:text-[#FAF4EC]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#6E4F3A]/20 bg-[#FFFDF9] text-[#5C3A21] transition-colors hover:border-[#8B5A2B] dark:border-[#D99B52]/20 dark:bg-[#241A14] dark:text-[#F2C58A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Company & Scope Clarification Banner */}
            <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-[#6E4F3A]/18 bg-[#F2EAE0] px-4 py-3 text-xs dark:border-[#D99B52]/18 dark:bg-[#261D17]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#241914] dark:text-[#FAF4EC]">
                <Building2 className="h-3.5 w-3.5 text-[#8B5A2B] dark:text-[#D99B52]" />
                {project.company}
              </span>
              <span className="h-3.5 w-px bg-[#6E4F3A]/25 dark:bg-[#D99B52]/25" />
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#364F33] dark:text-[#B9DCAC]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Scope: {project.roleScope}
              </span>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[#4E3B30] dark:text-[#D9C8B6]">
              {project.description}
            </p>

            {project.modules && project.modules.length > 0 && (
              <div className="mt-5">
                <div className="mb-2 flex items-center gap-1.5 font-pixel text-[10px] uppercase tracking-wider text-[#8B5A2B] dark:text-[#D99B52]">
                  <Layers className="h-3.5 w-3.5 text-[#4E6B4A] dark:text-[#9FD39E]" />
                  <span>Platform Modules</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.modules.map((mod) => (
                    <span
                      key={mod}
                      className="rounded-lg border border-[#4E6B4A]/25 bg-[#E7ECE2] px-3 py-1 text-xs font-medium text-[#364F33] dark:border-[#82A87B]/25 dark:bg-[#232C20] dark:text-[#B9DCAC]"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6">
              <h4 className="mb-3 font-pixel text-[10px] uppercase tracking-wider text-[#8B5A2B] dark:text-[#D99B52]">
                My Contributions
              </h4>
              <ul className="space-y-2.5">
                {project.contributions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-[#6E4F3A]/15 bg-[#FFFDF9] p-3 text-sm text-[#3B271E] dark:border-[#D99B52]/15 dark:bg-[#251B15] dark:text-[#E8D8C6]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5A2B] dark:text-[#D99B52]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#6E4F3A]/15 pt-4 dark:border-[#D99B52]/15">
              <div className="flex flex-wrap gap-1.5">
                {project.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-md border border-[#6E4F3A]/18 bg-[#F2EAE0] px-2.5 py-1 font-mono text-[11px] font-medium text-[#5C3A21] dark:border-[#D99B52]/20 dark:bg-[#281E17] dark:text-[#F2C58A]"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-[#3B271E] px-4 py-2 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#5C3A21] dark:bg-[#D99B52] dark:text-[#16100C]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
