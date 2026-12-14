import { motion } from 'framer-motion';
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { SectionHeader } from './ui/SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

export function Experience() {
  const { experience } = PORTFOLIO_CONFIG;

  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="03"
          eyebrow="Experience"
          title="Where I've"
          accentWord="worked"
          subtitle="From a summer ML internship to daily .NET and SQL Server work on healthcare billing websites."
          icon={Briefcase}
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Animated Vertical Timeline Spine */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-gradient-to-b from-[#8B5A2B] via-[#C67D3B]/60 to-transparent sm:left-[15px] dark:from-[#D99B52] dark:via-[#D99B52]/40"
          />

          <div className="space-y-8">
            {experience.map((item) => (
              <div key={item.id} className="relative">
                {/* Pixel-Square Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-6 top-7 flex h-6 w-6 items-center justify-center rounded-lg border-2 border-[#8B5A2B] bg-[#FAF7F2] shadow-sm sm:-left-10 sm:h-8 sm:w-8 dark:border-[#D99B52] dark:bg-[#1B1410]"
                >
                  <span className="h-2.5 w-2.5 bg-[#5C3A21] dark:bg-[#D99B52]" />
                </span>

                <SpotlightCard className="p-6 sm:p-8">
                  {/* Role & Company Header */}
                  <div className="flex flex-col justify-between gap-4 border-b border-[#6E4F3A]/15 pb-6 md:flex-row md:items-center dark:border-[#D99B52]/15">
                    <div>
                      <div
                        className={`mb-2 inline-flex items-center gap-2 rounded-lg border px-2.5 py-0.5 text-[11px] font-semibold ${
                          item.isCurrent
                            ? 'border-[#4E6B4A]/30 bg-[#E7ECE2] text-[#364F33] dark:border-[#82A87B]/30 dark:bg-[#232C20] dark:text-[#B9DCAC]'
                            : 'border-[#8B5A2B]/30 bg-[#F2EAE0] text-[#5C3A21] dark:border-[#D99B52]/30 dark:bg-[#2A1F18] dark:text-[#F2C58A]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 ${
                            item.isCurrent
                              ? 'bg-[#4E6B4A] dark:bg-[#9FD39E]'
                              : 'bg-[#8B5A2B] dark:bg-[#D99B52]'
                          }`}
                        />
                        <span>
                          {item.isCurrent ? 'Current Position' : 'Internship Experience'}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#241914] dark:text-[#FAF4EC]">
                        {item.role}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#5E493D] dark:text-[#D9C8B6]">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#7A4519] dark:text-[#F2C58A]">
                          <Building2 className="h-4 w-4" />
                          {item.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#7A5B47] dark:text-[#CBB7A3]">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 md:items-end">
                      <span className="inline-flex items-center gap-2 rounded-xl border border-[#6E4F3A]/22 bg-[#F2EAE0] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#3B271E] shadow-[0_4px_12px_-4px_rgba(58,36,20,0.16)] dark:border-[#D99B52]/25 dark:bg-[#261C16] dark:text-[#F2C58A] dark:shadow-none">
                        <Calendar className="h-3.5 w-3.5 text-[#8B5A2B] dark:text-[#D99B52]" />
                        {item.period}
                      </span>
                      <span className="text-xs text-[#7A5B47] dark:text-[#CBB7A3]">
                        {item.type}
                      </span>
                    </div>
                  </div>

                  {/* Role Summary */}
                  <p className="mt-5 text-[15px] leading-relaxed text-[#4E3B30] dark:text-[#D9C8B6]">
                    {item.summary}
                  </p>

                  {/* Responsibilities List */}
                  <div className="mt-6">
                    <h4 className="mb-3.5 font-pixel text-[11px] uppercase tracking-wider text-[#8B5A2B] dark:text-[#D99B52]">
                      Key Responsibilities &amp; Contributions
                    </h4>
                    <ul
                      className={`grid grid-cols-1 gap-3 ${
                        item.responsibilities.length > 1 ? 'md:grid-cols-2' : ''
                      }`}
                    >
                      {item.responsibilities.map((resp, idx) => (
                        <motion.li
                          key={resp}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: idx * 0.04 }}
                          className="flex items-start gap-2.5 rounded-xl border border-[#6E4F3A]/18 bg-[#FAF7F2] p-3.5 text-sm leading-relaxed text-[#3B271E] shadow-[0_4px_12px_-4px_rgba(58,36,20,0.13)] dark:border-[#D99B52]/15 dark:bg-[#261D17] dark:text-[#E8D8C6] dark:shadow-none"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5A2B] dark:text-[#D99B52]" />
                          <span>{resp}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Focus Tags */}
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[#6E4F3A]/15 pt-5 dark:border-[#D99B52]/15">
                    {item.focusTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#8B5A2B]/25 bg-[#F2EAE0] px-2.5 py-1 font-mono text-[11px] font-medium text-[#5C3A21] dark:border-[#D99B52]/25 dark:bg-[#2A1F18] dark:text-[#F2C58A]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
