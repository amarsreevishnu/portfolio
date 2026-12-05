import {
  Atom,
  Boxes,
  Bug,
  Code2,
  Cpu,
  Database,
  Flame,
  GitBranch,
  Globe,
  Laptop,
  Send,
  ShieldCheck,
  Table2,
  Terminal,
  Webhook,
  Zap,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';

const ICON_MAP = {
  python: { Icon: Cpu, color: 'text-emerald-300', bg: 'bg-emerald-500/10 border-emerald-400/25' },
  javascript: { Icon: Code2, color: 'text-amber-300', bg: 'bg-amber-500/10 border-amber-400/25' },
  django: { Icon: ShieldCheck, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-400/25' },
  drf: { Icon: Webhook, color: 'text-amber-300', bg: 'bg-amber-500/10 border-amber-400/25' },
  flask: { Icon: Flame, color: 'text-zinc-200', bg: 'bg-white/10 border-white/20' },
  fastapi: { Icon: Zap, color: 'text-emerald-300', bg: 'bg-emerald-500/10 border-emerald-400/25' },
  react: { Icon: Atom, color: 'text-emerald-300', bg: 'bg-emerald-500/10 border-emerald-400/25' },
  postgresql: { Icon: Database, color: 'text-emerald-300', bg: 'bg-emerald-500/10 border-emerald-400/25' },
  mysql: { Icon: Table2, color: 'text-amber-300', bg: 'bg-amber-500/10 border-amber-400/25' },
  git: { Icon: GitBranch, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-400/25' },
  github: { Icon: GitHubIcon, color: 'text-zinc-200', bg: 'bg-white/10 border-white/20' },
  vscode: { Icon: Laptop, color: 'text-emerald-300', bg: 'bg-emerald-500/10 border-emerald-400/25' },
  postman: { Icon: Send, color: 'text-amber-300', bg: 'bg-amber-500/10 border-amber-400/25' },
  api: { Icon: Globe, color: 'text-emerald-300', bg: 'bg-emerald-500/10 border-emerald-400/25' },
  oop: { Icon: Boxes, color: 'text-amber-300', bg: 'bg-amber-500/10 border-amber-400/25' },
  debugging: { Icon: Bug, color: 'text-emerald-300', bg: 'bg-emerald-500/10 border-emerald-400/25' },
  linux: { Icon: Terminal, color: 'text-amber-300', bg: 'bg-amber-500/10 border-amber-400/25' },
};

export default function TechIcon({ name, className = '' }) {
  const entry = ICON_MAP[name] || {
    Icon: Code2,
    color: 'text-emerald-300',
    bg: 'bg-emerald-500/10 border-emerald-400/25',
  };
  const { Icon, color, bg } = entry;

  return (
    <span
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${bg} ${color} ${className}`}
      aria-hidden="true"
    >
      <Icon className="h-5 w-5" strokeWidth={1.85} />
    </span>
  );
}
