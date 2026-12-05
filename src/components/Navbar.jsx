import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { NAV_LINKS } from '../data/navigation';
import { PERSONAL_INFO } from '../data/personal';
import { useActiveSection } from '../hooks/useActiveSection';
import MagneticButton from './MagneticButton';
import { cn } from '../utils/cn';

export default function Navbar() {
  const sectionIds = useMemo(() => NAV_LINKS.map((link) => link.id), []);
  const activeSection = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={cn(
          'pointer-events-auto mx-auto flex max-w-6xl xl:max-w-7xl 2xl:max-w-[82rem] items-center justify-between gap-3 rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 transition-all duration-300',
          scrolled
            ? 'bg-[#0b0f14]/75 backdrop-blur-xl border border-white/10 shadow-[0_16px_44px_-14px_rgba(0,0,0,0.85)]'
            : 'bg-transparent border border-transparent'
        )}
      >
        {/* Brand Wordmark (Name only — no VR monogram) */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="group flex shrink-0 items-baseline gap-2.5 rounded-lg py-1 focus-visible:outline-none"
          aria-label={`${PERSONAL_INFO.fullName} — Home`}
        >
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-emerald-300 whitespace-nowrap">
            {PERSONAL_INFO.fullName}
          </span>
          <span className="hidden xl:inline-block font-mono text-[11px] text-emerald-400/85">
            / {PERSONAL_INFO.role}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-sm font-medium rounded-xl transition-colors duration-200 inline-block whitespace-nowrap',
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-emerald-500/14 border border-emerald-400/30"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Resume CTA + Mobile Animated Hamburger */}
        <div className="flex shrink-0 items-center gap-2.5">
          <MagneticButton
            as="a"
            href={PERSONAL_INFO.resumeUrl}
            download={PERSONAL_INFO.resumeFilename}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/14 px-3.5 xl:px-4 py-2 text-xs font-semibold tracking-wide text-emerald-100 backdrop-blur-md transition-all duration-200 hover:border-emerald-300/60 hover:bg-emerald-500/25 whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5 text-emerald-300" />
            <span>Resume</span>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden relative flex h-10 w-10 flex-col items-center justify-center rounded-xl border border-white/12 bg-[#11161d]/80 backdrop-blur-md text-zinc-200 transition-colors hover:border-emerald-400/45"
          >
            <span
              className={cn(
                'block h-0.5 w-5 rounded-full bg-current transition-all duration-300',
                mobileOpen ? 'translate-y-[6px] rotate-45' : ''
              )}
            />
            <span
              className={cn(
                'my-1 block h-0.5 w-5 rounded-full bg-current transition-all duration-300',
                mobileOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
              )}
            />
            <span
              className={cn(
                'block h-0.5 w-5 rounded-full bg-current transition-all duration-300',
                mobileOpen ? '-translate-y-[6px] -rotate-45' : ''
              )}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="pointer-events-auto lg:hidden fixed inset-0 -z-10 bg-black/55 backdrop-blur-xs"
            />
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto lg:hidden mx-auto mt-2.5 max-w-6xl rounded-2xl bg-[#0b0f14]/92 backdrop-blur-xl border border-white/10 p-4 shadow-2xl"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        onClick={handleLinkClick}
                        className={cn(
                          'flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-400/30'
                            : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                        )}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-3 pt-3 border-t border-white/10 sm:hidden">
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download={PERSONAL_INFO.resumeFilename}
                  onClick={handleLinkClick}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/20 px-4 py-3 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4 text-emerald-300" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
