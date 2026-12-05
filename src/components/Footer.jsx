import { ArrowUp, Mail, Phone } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { NAV_LINKS } from '../data/navigation';
import { PERSONAL_INFO } from '../data/personal';
import { SOCIAL_LINKS } from '../data/social';
import MagneticButton from './MagneticButton';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#090c10]/95 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl xl:max-w-7xl 2xl:max-w-[82rem] px-4 sm:px-6 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand Wordmark */}
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-white">
              {PERSONAL_INFO.fullName}
            </p>
            <p className="mt-0.5 text-xs text-zinc-400">
              {PERSONAL_INFO.role} · {PERSONAL_INFO.location}
            </p>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-400">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="transition-colors duration-200 hover:text-emerald-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links & Back to Top */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={SOCIAL_LINKS.email.href}
              aria-label={`Email ${SOCIAL_LINKS.email.address}`}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#11161d] text-zinc-300 transition-all hover:border-emerald-400/45 hover:text-emerald-300"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL_LINKS.phone.href}
              aria-label={`Call ${SOCIAL_LINKS.phone.display}`}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#11161d] text-zinc-300 transition-all hover:border-amber-400/45 hover:text-amber-300"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL_LINKS.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#11161d] text-zinc-300 transition-all hover:border-emerald-400/45 hover:text-emerald-300"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#11161d] text-zinc-300 transition-all hover:border-emerald-400/45 hover:text-emerald-300"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>

            <MagneticButton
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-1 flex h-10 items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/12 px-3.5 text-xs font-medium text-emerald-200 transition-colors hover:border-emerald-300/60 hover:bg-emerald-500/20"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </MagneticButton>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {PERSONAL_INFO.fullName}. Built with React, Framer Motion, GSAP &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-[11px] text-zinc-500">
            Python · Django · Flask · FastAPI · PostgreSQL · MySQL · React.js
          </p>
        </div>
      </div>
    </footer>
  );
}
