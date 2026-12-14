import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  icon?: LucideIcon;
  align?: 'left' | 'center';
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  accentWord,
  subtitle,
  icon: Icon,
  align = 'left',
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 ${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-lg border border-[#8B5A2B]/25 bg-[#F2EAE0] px-3 py-1 text-xs font-medium text-[#5C3A21] shadow-[2px_2px_0px_0px_rgba(92,58,33,0.12)] dark:border-[#D99B52]/25 dark:bg-[#241B15] dark:text-[#E8C9A0] ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="font-pixel text-[11px] text-[#8B5A2B] dark:text-[#D99B52]">
          {index}
        </span>
        <span className="h-3 w-px bg-[#8B5A2B]/25 dark:bg-[#D99B52]/25" />
        {Icon && <Icon className="h-3.5 w-3.5 text-[#8B5A2B] dark:text-[#D99B52]" />}
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-[#241914] sm:text-4xl dark:text-[#FAF4EC]">
        {title}{' '}
        {accentWord && (
          <span className="bg-gradient-to-r from-[#6B3F1D] via-[#B4692E] to-[#8B5A2B] bg-clip-text text-transparent dark:from-[#E7B675] dark:via-[#D99B52] dark:to-[#F3D4A8]">
            {accentWord}
          </span>
        )}
      </h2>

      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[#5E493D] sm:text-lg dark:text-[#C4B2A0]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
