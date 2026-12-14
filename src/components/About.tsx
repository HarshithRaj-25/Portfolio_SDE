import { motion } from 'framer-motion';
import { Briefcase, Compass, Layers, Sparkles, UserCheck } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { SectionHeader } from './ui/SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

export function About() {
  const { personal, summary } = PORTFOLIO_CONFIG;

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="How I work and"
          accentWord="what I build"
          subtitle="A quick look at what I work on each day and where I am growing next."
          icon={UserCheck}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Main Narrative Card */}
          <SpotlightCard className="p-6 sm:p-8 lg:col-span-7">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8B5A2B]/14 text-[#6B3F1D] dark:bg-[#D99B52]/18 dark:text-[#F2C58A]">
                <Layers className="h-4 w-4" />
              </span>
              <h3 className="font-display text-lg font-bold text-[#241914] dark:text-[#FAF4EC]">
                Professional Summary
              </h3>
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-[#4E3B30] sm:text-base dark:text-[#D9C8B6]">
              {summary.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Career Focus Chips */}
            <div className="mt-7 border-t border-[#6E4F3A]/15 pt-5 dark:border-[#D99B52]/15">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7A5B47] dark:text-[#CBB7A3]">
                <Compass className="h-3.5 w-3.5 text-[#8B5A2B] dark:text-[#D99B52]" />
                <span>Career Focus</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {personal.careerFocus.map((focus, i) => (
                  <motion.span
                    key={focus}
                    initial={{ opacity: 0, scale: 0.94 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ y: -2 }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#8B5A2B]/25 bg-[#F2EAE0] px-3 py-1.5 text-xs font-semibold text-[#5C3A21] dark:border-[#D99B52]/25 dark:bg-[#281E17] dark:text-[#F2C58A]"
                  >
                    <span className="h-1.5 w-1.5 bg-[#8B5A2B] dark:bg-[#D99B52]" />
                    {focus}
                  </motion.span>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Right Snapshot Bento Grid */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {summary.highlights.map((item, idx) => (
                <SpotlightCard
                  key={item.label}
                  delay={idx * 0.07}
                  interactive
                  className="p-5"
                >
                  <p className="font-pixel text-[10px] uppercase tracking-wider text-[#8B5A2B] dark:text-[#D99B52]">
                    {item.label}
                  </p>
                  <p className="mt-2 font-display text-lg font-bold text-[#241914] dark:text-[#FAF4EC]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-[#6E4F3A] dark:text-[#CBB7A3]">
                    {item.detail}
                  </p>
                </SpotlightCard>
              ))}
            </div>

            {/* Technical Interests / Growing Stack */}
            <SpotlightCard
              delay={0.22}
              spotlightColor="rgba(198, 125, 59, 0.14)"
              className="flex-1 p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C67D3B]/15 text-[#7A4519] dark:bg-[#D99B52]/18 dark:text-[#F2C58A]">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-base font-bold text-[#241914] dark:text-[#FAF4EC]">
                    Modern .NET &amp; Full-Stack Focus
                  </h3>
                </div>
                <Briefcase className="h-4 w-4 text-[#8B6F5B]" />
              </div>

              <p className="text-sm leading-relaxed text-[#5E493D] dark:text-[#CBB7A3]">
                I work with SQL Server, T-SQL and ASP.NET every day. These are the
                newer .NET pieces I&apos;m building on:
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  'ASP.NET Core',
                  'C# & .NET Core',
                  'Entity Framework Core',
                  'ADO.NET',
                  'JWT & RBAC',
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#6E4F3A]/20 bg-[#F4ECE1] px-2.5 py-1 font-mono text-xs font-medium text-[#4A362B] dark:border-[#D99B52]/20 dark:bg-[#261D17] dark:text-[#E8D8C6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
