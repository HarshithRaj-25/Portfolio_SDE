import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Database,
  FolderGit2,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type CompanyProject,
  type PersonalProject,
} from '../data/portfolio';
import { SectionHeader } from './ui/SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

interface ProjectsProps {
  onSelectCompanyProject: (project: CompanyProject) => void;
}

const ACCENT_MAP: Record<
  CompanyProject['accent'],
  {
    badge: string;
    spotlight: string;
    icon: string;
  }
> = {
  indigo: {
    badge:
      'border-[#5C3A21]/25 bg-[#F2EAE0] text-[#5C3A21] dark:border-[#D99B52]/30 dark:bg-[#2A1F18] dark:text-[#F2C58A]',
    spotlight: 'rgba(139, 90, 43, 0.14)',
    icon: 'text-[#8B5A2B] dark:text-[#D99B52]',
  },
  violet: {
    badge:
      'border-[#8B5A2B]/25 bg-[#EFE4D6] text-[#73451D] dark:border-[#C67D3B]/30 dark:bg-[#2B1E16] dark:text-[#F0BA7A]',
    spotlight: 'rgba(198, 125, 59, 0.14)',
    icon: 'text-[#A6662E] dark:text-[#E7B675]',
  },
  sky: {
    badge:
      'border-[#6E5A47]/25 bg-[#EDE6DC] text-[#4A3B2D] dark:border-[#B89B7A]/30 dark:bg-[#26201A] dark:text-[#E8D5BC]',
    spotlight: 'rgba(110, 90, 71, 0.13)',
    icon: 'text-[#6E5A47] dark:text-[#D7BFA4]',
  },
  emerald: {
    badge:
      'border-[#4E6B4A]/30 bg-[#E7ECE2] text-[#364F33] dark:border-[#82A87B]/30 dark:bg-[#232C20] dark:text-[#B9DCAC]',
    spotlight: 'rgba(78, 107, 74, 0.12)',
    icon: 'text-[#4E6B4A] dark:text-[#9FD39E]',
  },
};

export function Projects({ onSelectCompanyProject }: ProjectsProps) {
  const { companyProjects, personalProjects } = PORTFOLIO_CONFIG;

  return (
    <>
      {/* Professional Company Projects */}
      <section id="projects" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            index="04"
            eyebrow="Company Projects"
            title="Systems I've"
            accentWord="contributed to"
            subtitle="Websites and internal systems I've worked on at ACN Healthcare RCM Services, from database logic to API integration. Click any card for details."
            icon={Building2}
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {companyProjects.map((project, idx) => {
              const accent = ACCENT_MAP[project.accent];
              return (
                <SpotlightCard
                  key={project.id}
                  delay={idx * 0.08}
                  spotlightColor={accent.spotlight}
                  interactive
                  onClick={() => onSelectCompanyProject(project)}
                  className="flex flex-col justify-between p-6 sm:p-7"
                >
                  <div>
                    {/* Top Metadata Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-[11px] font-semibold ${accent.badge}`}
                      >
                        <Database className="h-3 w-3" />
                        {project.category}
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#6E4F3A]/18 bg-[#FAF7F2] px-2.5 py-1 font-mono text-[10px] font-medium text-[#5E493D] dark:border-[#D99B52]/20 dark:bg-[#261D17] dark:text-[#D9C8B6]">
                        <ShieldCheck className="h-3 w-3 text-[#4E6B4A] dark:text-[#9FD39E]" />
                        {project.roleScope}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="mt-4 font-display text-xl font-bold text-[#241914] transition-colors group-hover:text-[#7A4519] dark:text-[#FAF4EC] dark:group-hover:text-[#F2C58A]">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#5E493D] dark:text-[#CBB7A3]">
                      {project.description}
                    </p>

                    {/* Optional Platform Modules */}
                    {project.modules && project.modules.length > 0 && (
                      <div className="mt-4 rounded-xl border border-[#6E4F3A]/18 bg-[#FAF7F2] p-3.5 shadow-[0_4px_12px_-4px_rgba(58,36,20,0.13)] dark:border-[#D99B52]/15 dark:bg-[#261D17] dark:shadow-none">
                        <div className="mb-2 flex items-center gap-1.5 font-pixel text-[10px] uppercase tracking-wider text-[#6E4F3A] dark:text-[#D99B52]">
                          <Layers className="h-3.5 w-3.5 text-[#4E6B4A] dark:text-[#9FD39E]" />
                          <span>Platform Modules</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {project.modules.map((mod) => (
                            <span
                              key={mod}
                              className="rounded-lg border border-[#4E6B4A]/25 bg-[#E7ECE2] px-2.5 py-1 text-xs font-medium text-[#364F33] dark:border-[#82A87B]/25 dark:bg-[#232C20] dark:text-[#B9DCAC]"
                            >
                              {mod}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* My Contributions */}
                    <div className="mt-5">
                      <p className="mb-2.5 font-pixel text-[10px] uppercase tracking-wider text-[#8B5A2B] dark:text-[#D99B52]">
                        Key Contributions
                      </p>
                      <ul className="space-y-2">
                        {project.contributions.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#3B271E] dark:text-[#E8D8C6]"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${accent.icon}`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Bottom Footer Row */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#6E4F3A]/15 pt-4 dark:border-[#D99B52]/15">
                    <div className="flex flex-wrap gap-1.5">
                      {project.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-md border border-[#6E4F3A]/18 bg-[#F2EAE0] px-2 py-0.5 font-mono text-[11px] font-medium text-[#5C3A21] dark:border-[#D99B52]/18 dark:bg-[#281E17] dark:text-[#E8C9A0]"
                        >
                          {area}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#7A4519] transition-transform group-hover:translate-x-0.5 dark:text-[#F2C58A]">
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Separate Section: Personal & Academic Projects */}
      <section id="personal-projects" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            index="05"
            eyebrow="Personal & Academic Projects"
            title="Side project"
            accentWord="built from scratch"
            subtitle="An independent Node.js and MySQL website I built to practice full-stack flows outside work."
            icon={FolderGit2}
          />

          <div className="space-y-6">
            {personalProjects.map((project: PersonalProject, idx: number) => (
              <SpotlightCard
                key={project.id}
                delay={idx * 0.08}
                spotlightColor="rgba(166, 102, 46, 0.14)"
                className="overflow-hidden p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Left Overview */}
                  <div className="lg:col-span-5">
                    <div className="inline-flex items-center gap-2 rounded-lg border border-[#8B5A2B]/25 bg-[#F2EAE0] px-3 py-1 text-xs font-semibold text-[#5C3A21] dark:border-[#D99B52]/25 dark:bg-[#2A1F18] dark:text-[#F2C58A]">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{project.category}</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-[#241914] sm:text-3xl dark:text-[#FAF4EC]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#5E493D] sm:text-[15px] dark:text-[#CBB7A3]">
                      {project.description}
                    </p>

                    {/* Technologies Used */}
                    <div className="mt-6">
                      <p className="mb-2.5 font-pixel text-[10px] uppercase tracking-wider text-[#8B5A2B] dark:text-[#D99B52]">
                        Technologies Used
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <motion.span
                            key={tech}
                            whileHover={{ y: -2 }}
                            className="rounded-lg border border-[#8B5A2B]/25 bg-[#F2EAE0] px-3 py-1.5 font-mono text-xs font-semibold text-[#5C3A21] dark:border-[#D99B52]/25 dark:bg-[#281E17] dark:text-[#F2C58A]"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Architecture Flow Pill */}
                    <div className="mt-6 rounded-xl border border-[#6E4F3A]/20 bg-[#FAF7F2] p-3.5 shadow-[0_4px_12px_-4px_rgba(58,36,20,0.14)] dark:border-[#D99B52]/18 dark:bg-[#261D17] dark:shadow-none">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#3B271E] dark:text-[#FAF4EC]">
                        <Sparkles className="h-3.5 w-3.5 text-[#8B5A2B] dark:text-[#D99B52]" />
                        <span>Application Flow</span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-[#7A5B47] dark:text-[#CBB7A3]">
                        Frontend UI → Node.js Backend → MySQL Storage &amp; Open Library API
                      </p>
                    </div>
                  </div>

                  {/* Right Features Grid */}
                  <div className="lg:col-span-7">
                    <div className="mb-3.5 flex items-center justify-between">
                      <p className="font-pixel text-[11px] uppercase tracking-wider text-[#8B5A2B] dark:text-[#D99B52]">
                        Implemented Features ({project.features.length})
                      </p>
                      <span className="font-mono text-[11px] text-[#7A5B47] dark:text-[#CBB7A3]">
                        Full-Stack Website
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {project.features.map((feature, fIdx) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: fIdx * 0.04 }}
                          className="flex items-center gap-3 rounded-xl border border-[#6E4F3A]/20 bg-[#FFFDF9] p-3.5 text-sm font-medium text-[#3B271E] shadow-[0_5px_14px_-5px_rgba(58,36,20,0.15)] transition-all hover:-translate-y-0.5 hover:border-[#8B5A2B]/50 hover:shadow-[0_8px_18px_-5px_rgba(58,36,20,0.2)] dark:border-[#D99B52]/18 dark:bg-[#261D17] dark:text-[#E8D8C6] dark:shadow-none"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#5C3A21] font-pixel text-[10px] text-[#FAF7F2] dark:bg-[#D99B52] dark:text-[#16100C]">
                            0{fIdx + 1}
                          </span>
                          <span>{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
