import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/experience';
import { useReducedMotion } from '../hooks/useReducedMotion';
import SectionHeading from '../components/SectionHeading';
import TiltCard from '../components/TiltCard';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.exp-reveal-card').forEach((card) => {
        gsap.from(card, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-20 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl xl:max-w-7xl 2xl:max-w-[82rem] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Professional"
          highlight="Experience"
          description="Operational coordination, structured documentation, and administrative execution inside a software company environment."
        />

        <div className="space-y-6">
          {EXPERIENCE_LIST.map((item) => (
            <div key={item.id} className="exp-reveal-card">
              <TiltCard maxTilt={3} className="p-5 sm:p-7 lg:p-8">
                <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                  {/* Company & Period Column */}
                  <div className="lg:col-span-4 flex flex-col justify-between border-b border-white/10 pb-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                        <Briefcase className="h-3 w-3" />
                        <span>{item.category}</span>
                      </span>

                      <h3 className="mt-4 text-xl sm:text-2xl font-bold text-white">
                        {item.company}
                      </h3>

                      <div className="mt-2.5 inline-flex items-center gap-2 font-mono text-xs text-amber-300">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{item.period}</span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/10 bg-[#0d1218] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Responsibilities Column */}
                  <div className="lg:col-span-8 flex flex-col justify-center">
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 mb-4">
                      Key Responsibilities
                    </h4>
                    <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {item.responsibilities.map((resp) => (
                        <li
                          key={resp}
                          className="flex items-start gap-3 rounded-xl border border-white/8 bg-[#0d1218]/85 p-4 text-sm leading-relaxed text-zinc-200"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
