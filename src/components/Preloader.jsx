import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/personal';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Preloader() {
  const reducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);

  const fullName = PERSONAL_INFO.fullName;
  const letterDelay = 0.18;
  const letterDuration = 0.35;

  useEffect(() => {
    if (reducedMotion || dismissed) return undefined;

    const totalMs =
      (fullName.length - 1) * letterDelay * 1000 +
      letterDuration * 1000 +
      250;

    const timer = window.setTimeout(() => {
      setDismissed(true);
    }, totalMs);

    return () => window.clearTimeout(timer);
  }, [reducedMotion, dismissed, fullName]);

  const visible = !reducedMotion && !dismissed;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          onClick={() => setDismissed(true)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090c10] px-6 cursor-pointer"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            <div className="relative flex min-h-20 w-full max-w-xs items-center justify-center rounded-2xl border border-emerald-400/35 bg-[#11161d] px-6 shadow-[0_0_45px_-10px_rgba(16,185,129,0.45)]">
              <span className="text-2xl font-bold font-display tracking-tight text-gradient-accent">
                {fullName.split('').map((letter, index) => (
                  <motion.span
                    key={`${letter}-${index}`}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: letterDuration,
                      ease: 'easeOut',
                      delay: index * letterDelay,
                    }}
                    className="inline-block"
                  >
                    {letter === ' ' ? '\u00A0' : letter}
                  </motion.span>
                ))}
              </span>
              <span className="animate-pulse-ring absolute inset-0 rounded-2xl border border-emerald-400/50" />
            </div>

            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.26em] text-zinc-400">
              {PERSONAL_INFO.role}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}