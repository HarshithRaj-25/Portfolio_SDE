import { type FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './ui/BrandIcons';
import { SectionHeader } from './ui/SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

/**
 * Replace YOUR_FORMSPREE_ID with your real Formspree form ID
 * (e.g. https://formspree.io/f/xyzabcde) to enable direct form submissions.
 */
const FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORMSPREE_ID';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'sent' | 'fallback' | 'error';

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: keyof FormState, value: string): string | undefined {
  const trimmed = value.trim();
  switch (field) {
    case 'name':
      return trimmed.length < 2
        ? 'Please enter your name (at least 2 characters).'
        : undefined;
    case 'email':
      return !trimmed || !EMAIL_PATTERN.test(trimmed)
        ? 'Please enter a valid email address.'
        : undefined;
    case 'subject':
      return trimmed.length < 3 ? 'Please add a short subject.' : undefined;
    case 'message':
      return trimmed.length < 10
        ? 'Please enter a message (at least 10 characters).'
        : undefined;
  }
}

function validateAll(values: FormState): FormErrors {
  const errors: FormErrors = {};
  (Object.keys(values) as Array<keyof FormState>).forEach((field) => {
    const err = validateField(field, values[field]);
    if (err) errors[field] = err;
  });
  return errors;
}

export function Contact() {
  const { links, personal } = PORTFOLIO_CONFIG;
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>(
    {}
  );
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field] || submitAttempted) {
      const nextErr = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErr = validateField(field, form[field]);
    setErrors((prev) => ({ ...prev, [field]: nextErr }));
  };

  const getVisibleError = (field: keyof FormState) => {
    if (!touched[field] && !submitAttempted) return undefined;
    return errors[field];
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitAttempted(true);
    const validationErrors = validateAll(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const payload = { ...form };
    setSubmittedData(payload);

    if (FORM_ENDPOINT.includes('YOUR_FORMSPREE_ID')) {
      setStatus('fallback');
      setForm(INITIAL_FORM);
      setTouched({});
      setSubmitAttempted(false);
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus('sent');
      setForm(INITIAL_FORM);
      setTouched({});
      setSubmitAttempted(false);
    } catch {
      setStatus('error');
    }
  };

  const handleResetForm = () => {
    setStatus('idle');
    setSubmittedData(null);
    setErrors({});
    setTouched({});
    setSubmitAttempted(false);
  };

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(links.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
      window.location.href = `mailto:${links.email}`;
    }
  };

  const buildMailtoHref = (data: FormState) => {
    const subject = encodeURIComponent(data.subject);
    const body = encodeURIComponent(
      `Hi ${personal.name},\n\n${data.message}\n\nBest regards,\n${data.name}\n(${data.email})`
    );
    return `mailto:${links.email}?subject=${subject}&body=${body}`;
  };

  const nameError = getVisibleError('name');
  const emailError = getVisibleError('email');
  const subjectError = getVisibleError('subject');
  const messageError = getVisibleError('message');

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Get in"
          accentWord="touch"
          subtitle="Looking for a backend or .NET engineer, or want to talk shop? Reach out here."
          icon={Mail}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Direct Links */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <SpotlightCard className="p-6">
              <h3 className="font-display text-lg font-bold text-[#241914] dark:text-[#FAF4EC]">
                Direct channels
              </h3>
              <p className="mt-1.5 text-sm text-[#5E493D] dark:text-[#CBB7A3]">
                Email, phone, LinkedIn or GitHub. Pick whatever works best for you.
              </p>

              <div className="mt-6 space-y-3">
                {/* Email Card */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#6E4F3A]/20 bg-[#FAF7F2] p-3.5 shadow-[0_5px_14px_-5px_rgba(58,36,20,0.15)] transition-all hover:border-[#8B5A2B]/45 hover:shadow-[0_8px_18px_-5px_rgba(58,36,20,0.22)] dark:border-[#D99B52]/18 dark:bg-[#261D17] dark:shadow-none">
                  <a
                    href={`mailto:${links.email}`}
                    className="flex min-w-0 items-center gap-3"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8B5A2B]/14 text-[#5C3A21] dark:bg-[#D99B52]/18 dark:text-[#F2C58A]">
                      <Mail className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-pixel text-[10px] uppercase tracking-wider text-[#8B5A2B] dark:text-[#D99B52]">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium text-[#241914] dark:text-[#FAF4EC]">
                        {links.email}
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#6E4F3A]/20 bg-[#F2EAE0] px-2.5 py-1.5 text-xs font-semibold text-[#5C3A21] transition-colors hover:border-[#8B5A2B] dark:border-[#D99B52]/25 dark:bg-[#1C1410] dark:text-[#F2C58A]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#4E6B4A] dark:text-[#9FD39E]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone Card */}
                <a
                  href={`tel:${links.phone.replace(/\s+/g, '')}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#6E4F3A]/20 bg-[#FAF7F2] p-3.5 shadow-[0_5px_14px_-5px_rgba(58,36,20,0.15)] transition-all hover:border-[#8B5A2B]/45 hover:shadow-[0_8px_18px_-5px_rgba(58,36,20,0.22)] dark:border-[#D99B52]/18 dark:bg-[#261D17] dark:shadow-none"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4E6B4A]/14 text-[#364F33] dark:bg-[#82A87B]/18 dark:text-[#B9DCAC]">
                      <Phone className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="font-pixel text-[10px] uppercase tracking-wider text-[#8B5A2B] dark:text-[#D99B52]">
                        Phone
                      </p>
                      <p className="text-sm font-medium text-[#241914] dark:text-[#FAF4EC]">
                        {links.phone}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#8B6F5B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5C3A21] dark:group-hover:text-[#F2C58A]" />
                </a>

                {/* LinkedIn Card */}
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#6E4F3A]/20 bg-[#FAF7F2] p-3.5 shadow-[0_5px_14px_-5px_rgba(58,36,20,0.15)] transition-all hover:border-[#8B5A2B]/45 hover:shadow-[0_8px_18px_-5px_rgba(58,36,20,0.22)] dark:border-[#D99B52]/18 dark:bg-[#261D17] dark:shadow-none"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C67D3B]/15 text-[#7A4519] dark:bg-[#D99B52]/18 dark:text-[#F2C58A]">
                      <LinkedInIcon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="font-pixel text-[10px] uppercase tracking-wider text-[#8B5A2B] dark:text-[#D99B52]">
                        LinkedIn
                      </p>
                      <p className="text-sm font-medium text-[#241914] dark:text-[#FAF4EC]">
                        Connect on LinkedIn
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#8B6F5B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5C3A21] dark:group-hover:text-[#F2C58A]" />
                </a>

                {/* GitHub Card */}
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#6E4F3A]/20 bg-[#FAF7F2] p-3.5 shadow-[0_5px_14px_-5px_rgba(58,36,20,0.15)] transition-all hover:border-[#8B5A2B]/45 hover:shadow-[0_8px_18px_-5px_rgba(58,36,20,0.22)] dark:border-[#D99B52]/18 dark:bg-[#261D17] dark:shadow-none"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5C3A21]/14 text-[#3B271E] dark:bg-[#B89B7A]/18 dark:text-[#E8D5BC]">
                      <GitHubIcon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="font-pixel text-[10px] uppercase tracking-wider text-[#8B5A2B] dark:text-[#D99B52]">
                        GitHub
                      </p>
                      <p className="text-sm font-medium text-[#241914] dark:text-[#FAF4EC]">
                        View repositories
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#8B6F5B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5C3A21] dark:group-hover:text-[#F2C58A]" />
                </a>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-[#6E4F3A]/15 pt-4 text-xs text-[#7A5B47] dark:border-[#D99B52]/15 dark:text-[#CBB7A3]">
                <MapPin className="h-3.5 w-3.5 text-[#8B5A2B] dark:text-[#D99B52]" />
                <span>Based in {personal.location}</span>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Column: Validated Contact Form */}
          <SpotlightCard className="p-6 sm:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              {status === 'sent' && submittedData ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="flex h-full flex-col items-center justify-center py-8 text-center"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#4E6B4A]/15 text-[#4E6B4A] ring-1 ring-[#4E6B4A]/30 dark:text-[#9FD39E]">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#241914] dark:text-[#FAF4EC]">
                    Thanks {submittedData.name}, got it. I&apos;ll reply soon.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5E493D] dark:text-[#CBB7A3]">
                    Your note has been delivered to my inbox.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="rounded-xl border border-[#6E4F3A]/25 px-4 py-2.5 text-sm font-semibold text-[#5C3A21] transition-colors hover:border-[#8B5A2B] dark:border-[#D99B52]/25 dark:text-[#E8C9A0]"
                    >
                      Send another message
                    </button>
                  </div>
                </motion.div>
              ) : status === 'fallback' && submittedData ? (
                <motion.div
                  key="fallback"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="flex h-full flex-col items-center justify-center py-8 text-center"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#4E6B4A]/15 text-[#4E6B4A] ring-1 ring-[#4E6B4A]/30 dark:text-[#9FD39E]">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#241914] dark:text-[#FAF4EC]">
                    Almost done, {submittedData.name}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5E493D] dark:text-[#CBB7A3]">
                    Click the button below to open your email app with your message
                    filled in and ready to send.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildMailtoHref(submittedData)}
                      className="inline-flex items-center gap-2 rounded-xl border-2 border-[#3B271E] bg-[#3B271E] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] shadow-[3px_3px_0px_0px_rgba(139,90,43,0.4)] transition-transform hover:scale-[1.02] dark:border-[#D99B52] dark:bg-[#D99B52] dark:text-[#16100C]"
                    >
                      <Send className="h-4 w-4" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="rounded-xl border border-[#6E4F3A]/25 px-4 py-2.5 text-sm font-semibold text-[#5C3A21] transition-colors hover:border-[#8B5A2B] dark:border-[#D99B52]/25 dark:text-[#E8C9A0]"
                    >
                      Write another message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <div className="mb-2">
                    <h3 className="font-display text-lg font-bold text-[#241914] dark:text-[#FAF4EC]">
                      Send a message
                    </h3>
                    <p className="mt-1 text-sm text-[#5E493D] dark:text-[#CBB7A3]">
                      Share a role, project question or anything you want to discuss.
                    </p>
                  </div>

                  {status === 'error' && submittedData && (
                    <div
                      role="alert"
                      className="flex flex-col gap-2 rounded-xl border border-rose-600/35 bg-rose-500/10 p-3.5 text-xs text-rose-800 sm:flex-row sm:items-center sm:justify-between dark:text-rose-200"
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>
                          Could not send via the form right now. You can retry or send
                          directly from your email app.
                        </span>
                      </div>
                      <a
                        href={buildMailtoHref(submittedData)}
                        className="shrink-0 font-semibold underline underline-offset-2"
                      >
                        Open Email App
                      </a>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-pixel text-[10px] uppercase tracking-wider text-[#5C3A21] dark:text-[#E8C9A0]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        placeholder="Your name"
                        aria-invalid={Boolean(nameError)}
                        className={`w-full rounded-xl border bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#241914] placeholder-[#9B8270] outline-none transition-colors focus:ring-2 dark:bg-[#261D17] dark:text-[#FAF4EC] dark:placeholder-[#8B7361] ${
                          nameError
                            ? 'border-rose-600/70 focus:border-rose-600 focus:ring-rose-500/20'
                            : 'border-[#6E4F3A]/22 focus:border-[#8B5A2B] focus:ring-[#8B5A2B]/20 dark:border-[#D99B52]/20 dark:focus:border-[#D99B52]'
                        }`}
                      />
                      {nameError && (
                        <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {nameError}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-pixel text-[10px] uppercase tracking-wider text-[#5C3A21] dark:text-[#E8C9A0]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(emailError)}
                        className={`w-full rounded-xl border bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#241914] placeholder-[#9B8270] outline-none transition-colors focus:ring-2 dark:bg-[#261D17] dark:text-[#FAF4EC] dark:placeholder-[#8B7361] ${
                          emailError
                            ? 'border-rose-600/70 focus:border-rose-600 focus:ring-rose-500/20'
                            : 'border-[#6E4F3A]/22 focus:border-[#8B5A2B] focus:ring-[#8B5A2B]/20 dark:border-[#D99B52]/20 dark:focus:border-[#D99B52]'
                        }`}
                      />
                      {emailError && (
                        <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {emailError}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-pixel text-[10px] uppercase tracking-wider text-[#5C3A21] dark:text-[#E8C9A0]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      onBlur={() => handleBlur('subject')}
                      placeholder="Backend Engineer role / project note"
                      aria-invalid={Boolean(subjectError)}
                      className={`w-full rounded-xl border bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#241914] placeholder-[#9B8270] outline-none transition-colors focus:ring-2 dark:bg-[#261D17] dark:text-[#FAF4EC] dark:placeholder-[#8B7361] ${
                        subjectError
                          ? 'border-rose-600/70 focus:border-rose-600 focus:ring-rose-500/20'
                          : 'border-[#6E4F3A]/22 focus:border-[#8B5A2B] focus:ring-[#8B5A2B]/20 dark:border-[#D99B52]/20 dark:focus:border-[#D99B52]'
                      }`}
                    />
                    {subjectError && (
                      <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {subjectError}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label
                        htmlFor="contact-message"
                        className="block font-pixel text-[10px] uppercase tracking-wider text-[#5C3A21] dark:text-[#E8C9A0]"
                      >
                        Message
                      </label>
                      <span className="font-mono text-[11px] text-[#8B6F5B] dark:text-[#CBB7A3]">
                        {form.message.length} chars
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      placeholder="Write your message here..."
                      aria-invalid={Boolean(messageError)}
                      className={`w-full resize-y rounded-xl border bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#241914] placeholder-[#9B8270] outline-none transition-colors focus:ring-2 dark:bg-[#261D17] dark:text-[#FAF4EC] dark:placeholder-[#8B7361] ${
                        messageError
                          ? 'border-rose-600/70 focus:border-rose-600 focus:ring-rose-500/20'
                          : 'border-[#6E4F3A]/22 focus:border-[#8B5A2B] focus:ring-[#8B5A2B]/20 dark:border-[#D99B52]/20 dark:focus:border-[#D99B52]'
                      }`}
                    />
                    {messageError && (
                      <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {messageError}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <motion.button
                      type="submit"
                      disabled={status === 'submitting'}
                      whileHover={{ scale: 1.01, y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#3B271E] bg-[#3B271E] px-6 py-3 text-sm font-semibold text-[#FAF7F2] shadow-[4px_4px_0px_0px_rgba(139,90,43,0.4)] transition-all hover:bg-[#5C3A21] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5A2B] disabled:opacity-60 sm:w-auto dark:border-[#D99B52] dark:bg-[#D99B52] dark:text-[#16100C] dark:hover:bg-[#E7B675]"
                    >
                      {status === 'submitting' ? (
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
                    </motion.button>

                    <a
                      href={`mailto:${links.email}`}
                      className="text-xs font-medium text-[#7A5B47] underline underline-offset-4 hover:text-[#3B271E] dark:text-[#CBB7A3] dark:hover:text-[#FAF4EC]"
                    >
                      Or email directly
                    </a>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
