import { ArrowUp, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './ui/BrandIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { personal, links } = PORTFOLIO_CONFIG;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print border-t border-[#6E4F3A]/18 bg-[#F2EAE0]/80 py-10 backdrop-blur-md dark:border-[#D99B52]/18 dark:bg-[#18120E]/90">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <span className="font-display text-base font-bold text-[#241914] dark:text-[#FAF4EC]">
              {personal.name}
            </span>
            <span className="text-[#8B6F5B]">•</span>
            <span className="text-sm font-semibold text-[#8B5A2B] dark:text-[#D99B52]">
              {personal.designation}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#7A5B47] dark:text-[#CBB7A3]">
            &copy; {CURRENT_YEAR} {personal.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#6E4F3A]/20 bg-[#FFFDF9] text-[#5C3A21] transition-colors hover:border-[#8B5A2B] hover:bg-[#EFE6D8] dark:border-[#D99B52]/20 dark:bg-[#241A14] dark:text-[#F2C58A]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#6E4F3A]/20 bg-[#FFFDF9] text-[#5C3A21] transition-colors hover:border-[#8B5A2B] hover:bg-[#EFE6D8] dark:border-[#D99B52]/20 dark:bg-[#241A14] dark:text-[#F2C58A]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${links.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#6E4F3A]/20 bg-[#FFFDF9] text-[#5C3A21] transition-colors hover:border-[#8B5A2B] hover:bg-[#EFE6D8] dark:border-[#D99B52]/20 dark:bg-[#241A14] dark:text-[#F2C58A]"
          >
            <Mail className="h-4 w-4" />
          </a>

          <span className="mx-1 h-5 w-px bg-[#6E4F3A]/20 dark:bg-[#D99B52]/20" />

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#6E4F3A]/20 bg-[#FFFDF9] px-3 text-xs font-semibold text-[#5C3A21] transition-colors hover:border-[#8B5A2B] hover:bg-[#EFE6D8] dark:border-[#D99B52]/20 dark:bg-[#241A14] dark:text-[#F2C58A]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
