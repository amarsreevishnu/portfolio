import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Sparkles, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import TechBadge from './TechBadge';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090c10]/85 p-3 sm:p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl atelier-card border border-emerald-400/25 p-5 sm:p-8"
          >
            {/* Sticky Flex Header Row */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {project.featured && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-mono text-emerald-200">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                    Featured Project
                  </span>
                )}
                <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-mono text-amber-200">
                  {project.category}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#0d1218] text-zinc-300 transition-colors hover:border-emerald-400/50 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3
              id="project-modal-title"
              className="mt-4 text-2xl sm:text-3xl font-bold text-white"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm sm:text-base font-medium text-emerald-300/90">
              {project.subtitle}
            </p>

            {/* Preview Visual */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1218]">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Architecture Description */}
            <p className="mt-6 text-sm sm:text-base leading-relaxed text-zinc-300">
              {project.longDescription}
            </p>

            {/* Features Grid */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 mb-3">
                Key Implemented Capabilities
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#0d1218]/90 px-3.5 py-2.5 text-sm text-zinc-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology Stack */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 mb-3">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <TechBadge key={tech} label={tech} />
                ))}
              </div>
            </div>

            {/* Action Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_25px_-5px_rgba(16,185,129,0.55)] transition-transform hover:scale-[1.02] hover:bg-emerald-400"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Visit Live Site</span>
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#11161d] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-emerald-400/50 hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>
                    {project.githubIsPlaceholder ? 'Repository (Placeholder)' : 'Source Code'}
                  </span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
