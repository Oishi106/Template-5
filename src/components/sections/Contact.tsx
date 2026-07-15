import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiSend, FiCheckCircle, FiMail, FiUser, FiMessageSquare } from 'react-icons/fi';
import { SectionHeading } from '../primitives/SectionHeading';
import { profile } from '../../data/portfolio';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus('sending');
    setErrorMsg('');

    try {
      await emailjs.sendForm(
        'service_portfolio',
        'template_contact',
        formRef.current,
        { publicKey: 'YOUR_PUBLIC_KEY' },
      );
      setStatus('success');
      formRef.current.reset();
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setErrorMsg('Could not send. Email me directly at ' + profile.email);
    }
  };

  const fieldClass =
    'w-full rounded-2xl glass px-4 py-3.5 pl-11 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-1 focus:ring-accent-cyan/50 transition';

  return (
    <section id="contact" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          description="Internship, collaboration, or just a conversation — my inbox is open."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="gradient-border relative mt-14 overflow-hidden rounded-3xl glass-strong p-8 sm:p-10"
        >
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 12, stiffness: 200 }}
                  className="grid h-16 w-16 place-items-center rounded-full bg-accent-emerald/15 text-accent-emerald"
                >
                  <FiCheckCircle size={32} />
                </motion.div>
                <h3 className="mt-5 text-xl font-semibold text-ink">Message sent</h3>
                <p className="mt-2 text-sm text-ink-muted">
                  Thanks for reaching out — I'll reply within 24 hours.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <div className="relative">
                  <FiUser className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" size={16} />
                  <input name="from_name" required placeholder="Your name" className={fieldClass} />
                </div>
                <div className="relative">
                  <FiMail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" size={16} />
                  <input name="reply_to" type="email" required placeholder="Your email" className={fieldClass} />
                </div>
                <div className="relative">
                  <FiMessageSquare className="pointer-events-none absolute left-4 top-4 text-ink-muted" size={16} />
                  <textarea name="message" required rows={5} placeholder="Your message" className={`${fieldClass} pt-3.5`} />
                </div>

                {status === 'error' && (
                  <p className="text-sm text-red-400">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-soft-gradient px-7 py-3.5 text-sm font-semibold text-space transition-all hover:shadow-glow disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        className="h-4 w-4 rounded-full border-2 border-space/30 border-t-space"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <FiSend className="transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
