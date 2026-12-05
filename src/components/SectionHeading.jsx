import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  className = '',
}) {
  const centered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'max-w-3xl mb-10 md:mb-14',
        centered && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            'inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.2em] text-emerald-300 mb-4',
            centered && 'justify-center'
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
          <span>{eyebrow}</span>
        </div>
      )}

      <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-50 leading-tight">
        {title}{' '}
        {highlight && <span className="text-gradient-accent">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
