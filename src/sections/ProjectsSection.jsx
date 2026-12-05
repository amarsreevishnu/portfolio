import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { PROJECTS } from '../data/projects';
import SectionHeading from '../components/SectionHeading';
import TiltCard from '../components/TiltCard';
import TechBadge from '../components/TechBadge';
import ProjectModal from '../components/ProjectModal';

export default function ProjectsSection() {
  const [expandedCardId, setExpandedCardId] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const toggleInlineExpand = (id) => {
    setExpandedCardId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="relative z-20 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl xl:max-w-7xl 2xl:max-w-[82rem] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Selected Works"
          title="Featured"
          highlight="Projects"
          description="Full-stack web applications, e-commerce workflows, REST API integrations, and interactive user interfaces."
        />

        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, index) => {
            const isInlineExpanded = expandedCardId === project.id;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="flex"
              >
                <TiltCard
                  maxTilt={4}
                  glowColor={
                    project.featured
                      ? 'rgba(16, 185, 129, 0.18)'
                      : 'rgba(245, 158, 11, 0.14)'
                  }
                  className="flex w-full flex-col p-4 sm:p-6"
                >
                  {/* Preview Image Container */}
                  <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0d1218]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090c10]/85 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60"
                    />

                    {/* Top-left Featured & Category Indicators */}
                    <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2 pr-12">
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/45 bg-[#090c10]/85 px-2.5 sm:px-3 py-1 text-[11px] font-mono font-medium text-emerald-200 backdrop-blur-md shadow-[0_0_20px_-4px_rgba(16,185,129,0.55)]">
                          <Sparkles className="h-3 w-3 text-emerald-400" />
                          Featured
                        </span>
                      )}
                      <span className="rounded-full border border-white/15 bg-[#090c10]/80 px-2.5 py-1 text-[11px] font-mono text-zinc-300 backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>

                    {/* Top-right modal trigger */}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.title} details`}
                      className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#090c10]/80 text-zinc-200 backdrop-blur-md transition-all hover:border-emerald-400/50 hover:text-emerald-300"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Content Body */}
                  <div className="relative z-10 mt-5 flex flex-1 flex-col">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-sm font-medium text-emerald-300/90">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {project.shortDescription}
                    </p>

                    {/* Tech Badges */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <TechBadge key={tech} label={tech} />
                      ))}
                    </div>

                    {/* Expandable Feature Highlights */}
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => toggleInlineExpand(project.id)}
                        aria-expanded={isInlineExpanded}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-300 transition-colors hover:text-emerald-200"
                      >
                        <span>
                          {isInlineExpanded
                            ? 'Hide Key Features'
                            : `View ${project.features.length} Key Features`}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${
                            isInlineExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isInlineExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-[#0d1218] p-3">
                              {project.features.map((feat) => (
                                <li
                                  key={feat}
                                  className="flex items-start gap-2 text-xs text-zinc-300"
                                >
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Action Footer */}
                    <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 sm:px-4 py-2 text-xs font-semibold text-zinc-950 shadow-[0_0_20px_-5px_rgba(16,185,129,0.5)] transition-all hover:bg-emerald-400"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#0d1218] px-3.5 sm:px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-emerald-400/50 hover:text-white"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            <span>
                              {project.githubIsPlaceholder ? 'GitHub (Placeholder)' : 'GitHub'}
                            </span>
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-mono text-zinc-400 transition-colors hover:text-emerald-300"
                      >
                        Full Details →
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Expandable Full Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
