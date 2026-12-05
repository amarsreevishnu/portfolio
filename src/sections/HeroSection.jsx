import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, Download, Mail, Sparkles } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { PERSONAL_INFO } from '../data/personal';
import { SOCIAL_LINKS } from '../data/social';
import { useReducedMotion } from '../hooks/useReducedMotion';
import MagneticButton from '../components/MagneticButton';
import HeroPortrait from '../components/HeroPortrait';

export default function HeroSection() {
  const heroRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        delay: 0.16,
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-center pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-14 overflow-hidden"
    >
      <div className="relative z-20 mx-auto grid w-full max-w-6xl xl:max-w-7xl 2xl:max-w-[82rem] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 flex flex-col items-start min-w-0">
          <div className="hero-reveal inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-mono text-emerald-200 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span className="truncate">{PERSONAL_INFO.availabilityBadge}</span>
          </div>

          <h1 className="hero-reveal mt-5 sm:mt-6 text-[2.15rem] sm:text-5xl lg:text-[3.4rem] xl:text-[3.85rem] 2xl:text-[4.25rem] font-bold tracking-tight text-zinc-50 leading-[1.08]">
            Hello, I&apos;m{' '}
            <span className="text-gradient-primary">{PERSONAL_INFO.shortName}</span>
          </h1>

          <p className="hero-reveal mt-3 sm:mt-4 text-xl sm:text-2xl lg:text-[1.75rem] xl:text-[2rem] font-display font-semibold text-gradient-accent">
            {PERSONAL_INFO.role}
          </p>

          <p className="hero-reveal mt-4 sm:mt-5 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-zinc-300">
            {PERSONAL_INFO.heroTagline}
          </p>

          {/* Primary Actions */}
          <div className="hero-reveal mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <MagneticButton
              as="a"
              href="#projects"
              className="group w-full sm:w-auto rounded-xl bg-emerald-500 px-5 sm:px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_32px_-6px_rgba(16,185,129,0.55)] transition-all duration-300 hover:bg-emerald-400 hover:shadow-[0_0_40px_-4px_rgba(52,211,153,0.7)] whitespace-nowrap"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={PERSONAL_INFO.resumeUrl}
              download={PERSONAL_INFO.resumeFilename}
              className="w-full sm:w-auto rounded-xl border border-white/12 bg-[#11161d]/90 px-5 sm:px-6 py-3.5 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-colors duration-200 hover:border-emerald-400/50 hover:bg-[#161d26] whitespace-nowrap"
            >
              <Download className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Download Resume</span>
            </MagneticButton>
          </div>

          {/* Direct Links */}
          <div className="hero-reveal mt-7 sm:mt-8 flex w-full flex-wrap items-center gap-2.5 sm:gap-3.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500">
              Connect
            </span>
            <div className="hidden sm:block h-px w-6 sm:w-8 bg-zinc-700" />

            <a
              href={SOCIAL_LINKS.email.href}
              aria-label={`Email ${SOCIAL_LINKS.email.address}`}
              className="inline-flex max-w-full min-w-0 h-10 items-center gap-2 rounded-xl border border-white/10 bg-[#11161d] px-3 sm:px-3.5 text-xs font-mono text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/45 hover:text-emerald-300"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="truncate">{SOCIAL_LINKS.email.address}</span>
            </a>

            <div className="flex items-center gap-2.5">
              <a
                href={SOCIAL_LINKS.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Vishnu Raj R on GitHub"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#11161d] text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/45 hover:text-emerald-300"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>

              <a
                href={SOCIAL_LINKS.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Vishnu Raj R on LinkedIn"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#11161d] text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/45 hover:text-amber-300"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right 2.5D Interactive Portrait Stage */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <HeroPortrait />
        </div>
      </div>

      {/* Scroll-Down Indicator placed cleanly in flex flow to prevent short-screen overlaps */}
      <div className="relative z-20 mt-8 sm:mt-10 hidden sm:flex justify-center">
        <a
          href="#about"
          aria-label="Scroll down to About section"
          className="group flex flex-col items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-zinc-500 transition-colors hover:text-emerald-300"
        >
          <span>Scroll</span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-zinc-700 p-1 group-hover:border-emerald-400/60">
            <ArrowDown className="h-3 w-3 animate-bounce text-emerald-400" />
          </span>
        </a>
      </div>
    </section>
  );
}
