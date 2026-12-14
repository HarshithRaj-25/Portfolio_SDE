import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Cpu,
  Database,
  Layout,
  Server,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, type SkillCategory } from '../data/portfolio';
import { SectionHeader } from './ui/SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

const ICON_MAP = {
  server: Server,
  database: Database,
  layout: Layout,
  wrench: Wrench,
  shield: ShieldCheck,
} as const;

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  {
    iconBg: string;
    badgeHover: string;
    spotlight: string;
    dot: string;
  }
> = {
  indigo: {
    iconBg:
      'bg-[#5C3A21]/12 text-[#5C3A21] ring-1 ring-[#5C3A21]/20 dark:bg-[#D99B52]/18 dark:text-[#F2C58A] dark:ring-[#D99B52]/25',
    badgeHover:
      'hover:border-[#8B5A2B]/60 hover:bg-[#EFE4D6] hover:text-[#3B271E] dark:hover:border-[#D99B52]/50 dark:hover:bg-[#33241A] dark:hover:text-[#FAF4EC]',
    spotlight: 'rgba(139, 90, 43, 0.14)',
    dot: 'bg-[#8B5A2B] dark:bg-[#D99B52]',
  },
  violet: {
    iconBg:
      'bg-[#8B5A2B]/14 text-[#73451D] ring-1 ring-[#8B5A2B]/25 dark:bg-[#C67D3B]/18 dark:text-[#F0BA7A] dark:ring-[#C67D3B]/25',
    badgeHover:
      'hover:border-[#8B5A2B]/60 hover:bg-[#EFE4D6] hover:text-[#3B271E] dark:hover:border-[#D99B52]/50 dark:hover:bg-[#33241A] dark:hover:text-[#FAF4EC]',
    spotlight: 'rgba(198, 125, 59, 0.14)',
    dot: 'bg-[#A6662E] dark:bg-[#E7B675]',
  },
  sky: {
    iconBg:
      'bg-[#6E5A47]/14 text-[#4A3B2D] ring-1 ring-[#6E5A47]/25 dark:bg-[#B89B7A]/18 dark:text-[#E8D5BC] dark:ring-[#B89B7A]/25',
    badgeHover:
      'hover:border-[#6E5A47]/60 hover:bg-[#EFE4D6] hover:text-[#3B271E] dark:hover:border-[#D99B52]/50 dark:hover:bg-[#33241A] dark:hover:text-[#FAF4EC]',
    spotlight: 'rgba(110, 90, 71, 0.13)',
    dot: 'bg-[#6E5A47] dark:bg-[#D7BFA4]',
  },
  emerald: {
    iconBg:
      'bg-[#4E6B4A]/14 text-[#364F33] ring-1 ring-[#4E6B4A]/25 dark:bg-[#82A87B]/18 dark:text-[#B9DCAC] dark:ring-[#82A87B]/25',
    badgeHover:
      'hover:border-[#4E6B4A]/60 hover:bg-[#E7ECE2] hover:text-[#283B26] dark:hover:border-[#82A87B]/50 dark:hover:bg-[#232C20] dark:hover:text-[#E5F2DF]',
    spotlight: 'rgba(78, 107, 74, 0.12)',
    dot: 'bg-[#4E6B4A] dark:bg-[#9FD39E]',
  },
  amber: {
    iconBg:
      'bg-[#A45D28]/14 text-[#7D4216] ring-1 ring-[#A45D28]/25 dark:bg-[#E09F5A]/18 dark:text-[#F5C689] dark:ring-[#E09F5A]/25',
    badgeHover:
      'hover:border-[#A45D28]/60 hover:bg-[#EFE2D3] hover:text-[#4D290D] dark:hover:border-[#E09F5A]/50 dark:hover:bg-[#342316] dark:hover:text-[#FAF4EC]',
    spotlight: 'rgba(164, 93, 40, 0.13)',
    dot: 'bg-[#A45D28] dark:bg-[#E09F5A]',
  },
};

export function Skills() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const categories = PORTFOLIO_CONFIG.skillCategories;

  const visibleCategories =
    selectedFilter === 'all'
      ? categories
      : categories.filter((c) => c.id === selectedFilter);

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            index="02"
            eyebrow="Technical Skills"
            title="Tools and stack"
            accentWord="I use daily"
            subtitle="The languages, database tools and practices I reach for when building and debugging backend code."
            icon={Cpu}
          />

          {/* Interactive Category Filter Pills */}
          <div className="mb-12 flex flex-wrap gap-1.5 rounded-2xl border border-[#6E4F3A]/22 bg-[#F2EAE0]/95 p-1.5 shadow-[0_8px_22px_-8px_rgba(58,36,20,0.2)] backdrop-blur-md dark:border-[#D99B52]/20 dark:bg-[#221913]">
            <button
              type="button"
              onClick={() => setSelectedFilter('all')}
              className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedFilter === 'all'
                  ? 'text-[#FAF7F2] dark:text-[#16100C]'
                  : 'text-[#5E493D] hover:text-[#241914] dark:text-[#CBB7A3] dark:hover:text-[#FAF4EC]'
              }`}
            >
              {selectedFilter === 'all' && (
                <motion.span
                  layoutId="skillFilterPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-[#5C3A21] dark:bg-[#D99B52]"
                />
              )}
              All
            </button>
            {categories.map((cat) => {
              const active = selectedFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedFilter(cat.id)}
                  className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-[#FAF7F2] dark:text-[#16100C]'
                      : 'text-[#5E493D] hover:text-[#241914] dark:text-[#CBB7A3] dark:hover:text-[#FAF4EC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[#5C3A21] dark:bg-[#D99B52]"
                    />
                  )}
                  {cat.id === 'backend'
                    ? '.NET & Backend'
                    : cat.id === 'database'
                      ? 'Databases'
                      : cat.id === 'frontend'
                        ? 'Frontend'
                        : cat.id === 'security'
                          ? 'Security & OOP'
                          : 'Testing & Tools'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Grid of Categorized Skills */}
        <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const Icon = ICON_MAP[category.iconName];
              const style = ACCENT_STYLES[category.accent];
              const colSpan =
                selectedFilter !== 'all'
                  ? 'md:col-span-6'
                  : category.featured
                    ? 'md:col-span-3'
                    : 'md:col-span-2';

              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.28 }}
                  className={colSpan}
                >
                  <SpotlightCard
                    delay={idx * 0.06}
                    spotlightColor={style.spotlight}
                    className="h-full p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.iconBg}`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-bold text-[#241914] dark:text-[#FAF4EC]">
                            {category.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#7A5B47] dark:text-[#CBB7A3]">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-md border border-[#6E4F3A]/20 bg-[#F2EAE0] px-2 py-0.5 font-pixel text-[10px] text-[#5C3A21] dark:border-[#D99B52]/25 dark:bg-[#281E17] dark:text-[#F2C58A]">
                        {category.skills.length}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ y: -2, scale: 1.02 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                          className={`inline-flex items-center gap-1.5 rounded-lg border border-[#6E4F3A]/22 bg-[#FFFDF9] px-3 py-1.5 text-xs font-medium text-[#3B271E] shadow-[0_3px_8px_-3px_rgba(58,36,20,0.15)] transition-colors dark:border-[#D99B52]/18 dark:bg-[#261D17] dark:text-[#E8D8C6] dark:shadow-none ${style.badgeHover}`}
                        >
                          <span className={`h-1.5 w-1.5 opacity-80 ${style.dot}`} />
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
