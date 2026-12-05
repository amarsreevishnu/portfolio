import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { PERSONAL_INFO } from '../data/personal';
import { SOCIAL_LINKS } from '../data/social';
import SectionHeading from '../components/SectionHeading';
import MagneticButton from '../components/MagneticButton';
import TiltCard from '../components/TiltCard';
import { validateContactForm } from '../utils/validators';
import { getContactConfig, submitContactMessage } from '../utils/contactService';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const contactConfig = useMemo(() => getContactConfig(), []);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copiedField, setCopiedField] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type === 'error' || status.type === 'success') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(''), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields before sending.',
      });
      return;
    }

    setErrors({});
    setStatus({ type: 'loading', message: 'Sending your message...' });

    try {
      const result = await submitContactMessage(formData);
      setStatus({ type: 'success', message: result.message });
      setFormData(INITIAL_FORM);
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to send your message right now. Please try emailing directly.',
      });
    }
  };

  return (
    <section id="contact" className="relative z-20 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl xl:max-w-7xl 2xl:max-w-[82rem] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Get in"
          highlight="Touch"
          description="Open to Python Developer opportunities, Django/Flask/FastAPI backend roles, and collaborative full-stack builds."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Emerald-Lit Portrait + Thiruvananthapuram Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <TiltCard maxTilt={4} className="overflow-hidden">
              {/* Warm-Lit Emerald Shirt Portrait */}
              <div className="group relative aspect-[16/11] overflow-hidden border-b border-white/10 bg-[#0d1218]">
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

              <div className="relative z-10 p-5 sm:p-6 space-y-5">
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
                      className="flex min-w-0 items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-zinc-200 hover:text-emerald-300"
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
                      className="flex min-w-0 items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-zinc-200 hover:text-amber-300"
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

          {/* Right Column: Validated Configurable Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl atelier-card p-5 sm:p-8 h-full">
              {!contactConfig.isConfigured && (
                <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-100">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <div>
                    <p className="font-semibold text-amber-200">
                      Backend / Email Delivery Not Yet Configured
                    </p>
                    <p className="mt-0.5 text-amber-100/80">
                      This form validates input and sends live HTTP requests once{' '}
                      <code className="font-mono text-amber-200">VITE_CONTACT_ENDPOINT</code>,{' '}
                      <code className="font-mono text-amber-200">VITE_WEB3FORMS_ACCESS_KEY</code>, or EmailJS keys are set in{' '}
                      <code className="font-mono text-amber-200">.env</code>.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-white/12 bg-[#0d1218] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-emerald-400 focus:outline-none"
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/12 bg-[#0d1218] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-emerald-400 focus:outline-none"
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    placeholder="Role inquiry, project collaboration, or technical discussion"
                    className="w-full rounded-xl border border-white/12 bg-[#0d1218] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-emerald-400 focus:outline-none"
                  />
                  {errors.subject && (
                    <p id="error-subject" className="mt-1.5 text-xs text-rose-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    placeholder="Tell me about your team, role, or project scope..."
                    className="w-full resize-y rounded-xl border border-white/12 bg-[#0d1218] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-emerald-400 focus:outline-none"
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status.type === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.type === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{status.message}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <MagneticButton
                    type="submit"
                    disabled={status.type === 'loading'}
                    className="rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_28px_-6px_rgba(16,185,129,0.55)] transition-all hover:bg-emerald-400 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status.type === 'loading' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </MagneticButton>

                  <a
                    href={SOCIAL_LINKS.email.href}
                    className="text-xs font-mono text-zinc-400 hover:text-emerald-300 transition-colors break-all"
                  >
                    Or email {SOCIAL_LINKS.email.address} →
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
