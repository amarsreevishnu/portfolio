import { cn } from '../utils/cn';

export default function TechBadge({ label, className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-emerald-400/20 bg-[#0d1218] px-2.5 py-1 text-[11px] font-mono text-zinc-200 transition-colors duration-200 hover:border-emerald-400/50 hover:text-emerald-200',
        className
      )}
    >
      {label}
    </span>
  );
}
