import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/skills';
import SectionHeading from '../components/SectionHeading';
import TiltCard from '../components/TiltCard';
import TechIcon from '../components/TechIcon';
import { cn } from '../utils/cn';

const ACCENT_STYLES = {
  emerald: {
    pill: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
    glow: 'rgba(16, 185, 129, 0.16)',
  },
  amber: {
    pill: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
    glow: 'rgba(245, 158, 11, 0.14)',
  },
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="relative z-20 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl xl:max-w-7xl 2xl:max-w-[82rem] px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between  ">
          <SectionHeading
            eyebrow="Technical Skills"
            title="Core Engineering"
            highlight="Capabilities"
            description="Technologies, frameworks, databases, and engineering fundamentals organized from my resume."
            className="mb-0 lg:mb-0"
          />
         </div>
         <div className="mx-auto max-w-6xl xl:max-w-7xl 2xl:max-w-[82rem] px-4 sm:px-6 pb-4"> 
          {/* Category Filter Pills (scrollable horizontally on narrow phones without overflow) */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex max-w-full items-center gap-1.5 overflow-x-auto rounded-2xl border border-white/10 bg-[#11161d]/90 p-1.5 backdrop-blur-md sm:flex-wrap"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={cn(
                'shrink-0 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-medium transition-all duration-200',
                activeCategory === 'all'
                  ? 'bg-emerald-500/18 text-emerald-200 border border-emerald-400/35'
                  : 'text-zinc-400 hover:text-zinc-100'
              )}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  'shrink-0 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-medium transition-all duration-200',
                  activeCategory === category.id
                    ? 'bg-emerald-500/18 text-emerald-200 border border-emerald-400/35'
                    : 'text-zinc-400 hover:text-zinc-100'
                )}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Skill Cards */}
        <div className="space-y-12">
          {visibleCategories.map((category) => {
            const accent = ACCENT_STYLES[category.accent] || ACCENT_STYLES.emerald;
            return (
              <div key={category.id}>
                <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {category.title}
                    </h3>
                    <span
                      className={cn(
                        'rounded-full border px-2.5 py-0.5 font-mono text-[11px]',
                        accent.pill
                      )}
                    >
                      {category.skills.length}{' '}
                      {category.skills.length === 1 ? 'Item' : 'Items'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    {category.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {category.skills.map((skill, idx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                    >
                      <TiltCard
                        maxTilt={5}
                        glowColor={accent.glow}
                        className="h-full p-4 sm:p-5 transition-transform duration-300 hover:-translate-y-1"
                      >
                        <div className="relative z-10 flex items-start gap-3.5">
                          <TechIcon name={skill.icon} />
                          <div className="min-w-0 flex-1">
                            <h4 className="font-display text-base font-semibold leading-snug text-white">
                              {skill.name}
                            </h4>
                            <span className="mt-1 inline-block font-mono text-[11px] text-emerald-300/90">
                              {skill.tag}
                            </span>
                            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                              {skill.description}
                            </p>
                          </div>
                        </div>
                      </TiltCard>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
