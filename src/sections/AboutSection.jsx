import { motion } from 'framer-motion';
import {
  Cpu,
  Database,
  Download,
  Layers,
  Mail,
  MapPin,
  Server,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { SOCIAL_LINKS } from '../data/social';
import SectionHeading from '../components/SectionHeading';
import TiltCard from '../components/TiltCard';

const HIGHLIGHT_ICONS = {
  Cpu,
  Database,
  Layers,
  Server,
  Sparkles,
  Workflow,
};

export default function AboutSection() {
  return (
    <section id="about" className="relative z-20 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl xl:max-w-7xl 2xl:max-w-[82rem] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Coding Workstation Visual + Developer Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <TiltCard maxTilt={4} className="overflow-hidden">
              {/* Coding Workstation Photograph */}
              <div className="group relative aspect-[4/3] sm:aspect-[16/12] overflow-hidden border-b border-white/10 bg-[#0d1218]">
                <img
                  src={PERSONAL_INFO.workspaceImage}
                  alt={`${PERSONAL_INFO.fullName} working at a Python development workstation`}
                  width={819}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_22%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Seamless obsidian bottom fade into card body */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11161d] via-[#11161d]/20 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-emerald-500/5 mix-blend-soft-light"
                />
              </div>

              {/* Developer Dossier Details */}
              <div className="relative z-10 p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-400">
                      Developer Profile
                    </p>
                    <h3 className="mt-1 text-lg sm:text-xl font-bold text-white">
                      {PERSONAL_INFO.fullName}
                    </h3>
                  </div>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/12 px-3 py-1 font-mono text-[11px] text-emerald-200 whitespace-nowrap">
                    {PERSONAL_INFO.role}
                  </span>
                </div>

                <dl className="space-y-3 text-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 border-b border-white/6 pb-3">
                    <dt className="font-mono text-xs text-zinc-400 shrink-0">Location</dt>
                    <dd className="flex items-center gap-1.5 sm:justify-end text-zinc-100">
                      <MapPin className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      <span>{SOCIAL_LINKS.location.value}</span>
                    </dd>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 border-b border-white/6 pb-3">
                    <dt className="font-mono text-xs text-zinc-400 shrink-0">Languages</dt>
                    <dd className="sm:text-right font-medium text-zinc-100">
                      Python · JavaScript
                    </dd>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 border-b border-white/6 pb-3">
                    <dt className="font-mono text-xs text-zinc-400 shrink-0">Frameworks</dt>
                    <dd className="sm:text-right font-medium text-zinc-100">
                      Django · DRF · Flask · FastAPI
                    </dd>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 border-b border-white/6 pb-3">
                    <dt className="font-mono text-xs text-zinc-400 shrink-0">Frontend &amp; DB</dt>
                    <dd className="sm:text-right font-medium text-zinc-100">
                      React.js · PostgreSQL · MySQL
                    </dd>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                    <dt className="font-mono text-xs text-zinc-400 shrink-0">Email</dt>
                    <dd className="min-w-0 sm:text-right">
                      <a
                        href={SOCIAL_LINKS.email.href}
                        className="font-mono text-xs text-emerald-300 hover:underline break-all"
                      >
                        {SOCIAL_LINKS.email.address}
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    download={PERSONAL_INFO.resumeFilename}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500/15 border border-emerald-400/35 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Resume PDF</span>
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-[#0d1218] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/45 hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5 text-amber-400" />
                    <span>Contact Me</span>
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Column: Narrative & Core Engineering Focus */}
          <div className="lg:col-span-7 min-w-0">
            <SectionHeading
              eyebrow="About Me"
              title="Writing Clean Python Code for"
              highlight="Reliable Applications"
              className="mb-7 md:mb-8"
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="space-y-4 text-sm sm:text-base lg:text-lg leading-relaxed text-zinc-300"
            >
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {PERSONAL_INFO.highlights.map((item, index) => {
                const Icon = HIGHLIGHT_ICONS[item.icon] || Cpu;
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.05 }}
                    className="group rounded-2xl border border-white/8 bg-[#11161d]/80 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/35 hover:bg-[#151c25]"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300 transition-colors group-hover:border-amber-400/40 group-hover:text-amber-300">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
