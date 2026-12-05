import { motion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/education';
import SectionHeading from '../components/SectionHeading';
import TiltCard from '../components/TiltCard';

export default function EducationSection() {
  return (
    <section id="education" className="relative z-20 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl xl:max-w-7xl 2xl:max-w-[82rem] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education &"
          highlight="Qualifications"
          description="Academic foundation in Commerce, Co-operation, and Computer Applications."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION_LIST.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <TiltCard
                maxTilt={4}
                glowColor={
                  index === 0
                    ? 'rgba(16, 185, 129, 0.16)'
                    : 'rgba(245, 158, 11, 0.14)'
                }
                className="h-full p-5 sm:p-7"
              >
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                        <GraduationCap className="h-3.5 w-3.5" />
                        <span>{edu.level}</span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-300/90">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{edu.period}</span>
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg sm:text-2xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-emerald-300/90">
                      {edu.institution}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {edu.details}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
