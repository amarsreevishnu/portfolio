import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Check,
  Copy,
  Database,
  Download,
  Layers,
  Mail,
  MapPin,
  Phone,
  Server,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { PERSONAL_INFO } from '../data/personal';
import { SOCIAL_LINKS } from '../data/social';
import SectionHeading from '../components/SectionHeading';
import MagneticButton from '../components/MagneticButton';
import TiltCard from '../components/TiltCard';

const COLLABORATION_AREAS = [
  {
    id: 'backend',
    title: 'Backend Engineering',
    description:
      'RESTful APIs, authentication, and business logic with Python, Django, DRF, Flask, and FastAPI.',
    icon: Server,
    accent: 'emerald',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Delivery',
    description:
      'Responsive React.js & Redux Toolkit interfaces paired cleanly with Django backend services.',
    icon: Layers,
    accent: 'amber',
  },
  {
    id: 'data',
    title: 'Databases & Integrations',
    description:
      'Relational schema design in PostgreSQL & MySQL along with Razorpay payment and PDF workflows.',
    icon: Database,
    accent: 'emerald',
  },
  {
    id: 'availability',
    title: 'Engagement & Work Mode',
    description:
      'Ready for full-time Python/Django roles and collaborative builds across on-site, hybrid, or remote teams.',
    icon: Briefcase,
    accent: 'amber',
  },
];

const INQUIRY_TOPICS = [
  {
    id: 'role',
    label: 'Python / Django Role',
    subject: 'Python / Django Developer Opportunity',
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Build',
    subject: 'Full-Stack React & Django Project Inquiry',
  },
  {
    id: 'backend',
    label: 'API & Backend Work',
    subject: 'Backend API Development Discussion',
  },
  {
    id: 'connect',
    label: 'General Connect',
    subject: 'Connecting via Portfolio',
  },
];

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState('');
  const [selectedTopic, setSelectedTopic] = useState(INQUIRY_TOPICS[0]);

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(''), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const mailtoHref = `${SOCIAL_LINKS.email.href}?subject=${encodeURIComponent(
    selectedTopic.subject
  )}`;

  return (
    <section id="contact" className="relative z-20 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl xl:max-w-7xl 2xl:max-w-[82rem] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Get in"
          highlight="Touch"
          description="Open to Python Developer opportunities, Django/Flask/FastAPI backend roles, and collaborative full-stack builds."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Emerald-Lit Portrait + Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex"
          >
            <TiltCard maxTilt={4} className="flex h-full w-full flex-col overflow-hidden">
              {/* Warm-Lit Emerald Shirt Portrait */}
              <div className="group relative aspect-[16/11] shrink-0 overflow-hidden border-b border-white/10 bg-[#0d1218]">
                <img
                  src={PERSONAL_INFO.connectImage}
                  alt={`${PERSONAL_INFO.fullName} — available for collaboration`}
                  width={819}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11161d] via-[#11161d]/25 to-transparent"
                />

                {/* Overlay Location Tag */}
                <div className="absolute inset-x-4 bottom-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-emerald-300">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                    </span>
                    Available to Connect
                  </span>
                  <span className="font-mono text-[11px] text-amber-300/90">
                    {SOCIAL_LINKS.location.coordinates.display}
                  </span>
                </div>
              </div>

              <div className="relative z-10 flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
                <div className="space-y-5">
                  {/* Location Summary */}
                  <div className="flex items-center gap-3 rounded-2xl border border-emerald-400/20 bg-[#0d1218] p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm sm:text-base font-semibold text-white">
                        {SOCIAL_LINKS.location.value}
                      </p>
                      <p className="text-xs text-zinc-400">
                        Available for on-site, hybrid, and remote roles
                      </p>
                    </div>
                  </div>

                  {/* Direct Contact Details */}
                  <div className="space-y-3">
                    <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                      Direct Contact
                    </h3>

                    {/* Email */}
                    <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-white/10 bg-[#0d1218] px-3.5 sm:px-4 py-3">
                      <a
                        href={SOCIAL_LINKS.email.href}
                        className="flex min-w-0 items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-zinc-200 transition-colors hover:text-emerald-300"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                        <span className="truncate">{SOCIAL_LINKS.email.address}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('email', SOCIAL_LINKS.email.address)}
                        aria-label="Copy email address"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#11161d] text-zinc-300 transition-colors hover:border-emerald-400/45 hover:text-emerald-300"
                      >
                        {copiedField === 'email' ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-white/10 bg-[#0d1218] px-3.5 sm:px-4 py-3">
                      <a
                        href={SOCIAL_LINKS.phone.href}
                        className="flex min-w-0 items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-zinc-200 transition-colors hover:text-amber-300"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                        <span className="truncate font-mono">{SOCIAL_LINKS.phone.display}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('phone', SOCIAL_LINKS.phone.raw)}
                        aria-label="Copy phone number"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#11161d] text-zinc-300 transition-colors hover:border-amber-400/45 hover:text-amber-300"
                      >
                        {copiedField === 'phone' ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Social Profiles */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={SOCIAL_LINKS.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center sm:justify-start gap-2.5 rounded-2xl border border-white/10 bg-[#0d1218] px-4 py-3 text-sm text-zinc-200 transition-colors hover:border-emerald-400/45 hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center sm:justify-start gap-2.5 rounded-2xl border border-white/10 bg-[#0d1218] px-4 py-3 text-sm text-zinc-200 transition-colors hover:border-amber-400/45 hover:text-white"
                  >
                    <LinkedInIcon className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Column: Role Focus & Quick Connect Hub */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 flex"
          >
            <TiltCard
              maxTilt={3}
              glowColor="rgba(245, 158, 11, 0.12)"
              className="flex h-full w-full flex-col justify-between gap-6 p-5 sm:p-8"
            >
              <div className="relative z-10 space-y-6">
                {/* Availability Header */}
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono text-emerald-200">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{PERSONAL_INFO.availabilityBadge}</span>
                  </span>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white">
                    Let&apos;s Build Something Reliable Together
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                    Whether you&apos;re hiring a Python Developer or looking for a full-stack
                    collaborator across Django and React.js, choose a topic below to open a
                    pre-addressed email or grab my resume directly.
                  </p>
                </div>

                {/* Role & Engineering Fit Grid */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {COLLABORATION_AREAS.map((area) => {
                    const Icon = area.icon;
                    const isAmber = area.accent === 'amber';

                    return (
                      <div
                        key={area.id}
                        className="rounded-2xl border border-white/10 bg-[#0d1218]/90 p-4 transition-colors duration-200 hover:border-emerald-400/35"
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                              isAmber
                                ? 'border-amber-400/25 bg-amber-500/10 text-amber-300'
                                : 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <h4 className="font-display text-sm font-semibold text-white">
                              {area.title}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                              {area.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Quick Email Topic Selector */}
                <div className="rounded-2xl border border-white/10 bg-[#0d1218] p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
                      Quick Inquiry Topic
                    </span>
                    <span className="font-mono text-[11px] text-emerald-300/90">
                      Subject: {selectedTopic.subject}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_TOPICS.map((topic) => {
                      const active = selectedTopic.id === topic.id;
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => setSelectedTopic(topic)}
                          aria-pressed={active}
                          className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                            active
                              ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200 shadow-[0_0_20px_-6px_rgba(16,185,129,0.5)]'
                              : 'border-white/10 bg-[#11161d] text-zinc-300 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {topic.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <div className="flex flex-wrap items-center gap-3">
                  <MagneticButton
                    as="a"
                    href={mailtoHref}
                    className="group rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_28px_-6px_rgba(16,185,129,0.55)] transition-all hover:bg-emerald-400"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email Directly</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </MagneticButton>

                  <MagneticButton
                    as="a"
                    href={PERSONAL_INFO.resumeUrl}
                    download={PERSONAL_INFO.resumeFilename}
                    className="rounded-xl border border-white/12 bg-[#0d1218] px-5 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-amber-400/45 hover:text-white"
                  >
                    <Download className="h-4 w-4 text-amber-400" />
                    <span>Resume PDF</span>
                  </MagneticButton>
                </div>

                <a
                  href={SOCIAL_LINKS.phone.href}
                  className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 transition-colors hover:text-emerald-300"
                >
                  <Phone className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{SOCIAL_LINKS.phone.display}</span>
                </a>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
