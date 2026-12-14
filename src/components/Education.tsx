import { motion } from 'framer-motion';
import { Award, Calendar, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { SectionHeader } from './ui/SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

export function Education() {
  const { education } = PORTFOLIO_CONFIG;

  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="06"
          eyebrow="Education"
          title="Degrees &"
          accentWord="study"
          subtitle="A master's degree in progress and a finished bachelor's, both in computer applications."
          icon={GraduationCap}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {education.map((edu, idx) => (
            <SpotlightCard
              key={edu.id}
              delay={idx * 0.08}
              spotlightColor="rgba(166, 102, 46, 0.14)"
              className="flex flex-col justify-between p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: -6, scale: 1.05 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#8B5A2B]/30 bg-[#F2EAE0] text-[#5C3A21] dark:border-[#D99B52]/30 dark:bg-[#2A1F18] dark:text-[#F2C58A]"
                    >
                      <GraduationCap className="h-6 w-6" />
                    </motion.div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#8B5A2B]/25 bg-[#F2EAE0] px-2.5 py-0.5 font-pixel text-[10px] font-bold text-[#5C3A21] dark:border-[#D99B52]/25 dark:bg-[#2A1F18] dark:text-[#F2C58A]">
                          {edu.shortDegree}
                        </span>
                        {edu.isCurrent && (
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#4E6B4A]/30 bg-[#E7ECE2] px-2.5 py-0.5 text-[11px] font-semibold text-[#364F33] dark:border-[#82A87B]/30 dark:bg-[#232C20] dark:text-[#B9DCAC]">
                            <span className="h-1.5 w-1.5 bg-[#4E6B4A] dark:bg-[#9FD39E]" />
                            In Progress
                          </span>
                        )}
                        {edu.score && (
                          <span className="inline-flex items-center gap-1 rounded-lg border border-[#A45D28]/30 bg-[#EFE2D3] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#7D4216] dark:border-[#E09F5A]/30 dark:bg-[#342316] dark:text-[#F5C689]">
                            <Award className="h-3 w-3" />
                            {edu.score}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2.5 font-display text-lg font-bold text-[#241914] sm:text-xl dark:text-[#FAF4EC]">
                        {edu.degree}
                      </h3>

                      {edu.specialization && (
                        <p className="mt-0.5 text-sm font-semibold text-[#8B5A2B] dark:text-[#D99B52]">
                          Specialization: {edu.specialization}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#6E4F3A]/15 pb-4 text-sm text-[#5E493D] dark:border-[#D99B52]/15 dark:text-[#D9C8B6]">
                  <div>
                    <p className="font-semibold text-[#241914] dark:text-[#FAF4EC]">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#7A5B47] dark:text-[#CBB7A3]">
                      <MapPin className="h-3.5 w-3.5" />
                      {edu.location}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#6E4F3A]/22 bg-[#F2EAE0] px-3 py-1.5 font-mono text-xs font-semibold text-[#3B271E] shadow-[0_4px_10px_-4px_rgba(58,36,20,0.16)] dark:border-[#D99B52]/25 dark:bg-[#261C16] dark:text-[#F2C58A] dark:shadow-none">
                    <Calendar className="h-3.5 w-3.5 text-[#8B5A2B] dark:text-[#D99B52]" />
                    {edu.period}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5">
                {edu.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 rounded-xl border border-[#6E4F3A]/16 bg-[#FAF7F2] p-2.5 text-sm text-[#3B271E] shadow-[0_3px_10px_-4px_rgba(58,36,20,0.12)] dark:border-[#D99B52]/15 dark:bg-[#261D17] dark:text-[#E8D8C6] dark:shadow-none"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5A2B] dark:text-[#D99B52]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
