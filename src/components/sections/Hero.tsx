import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiFacebook, FiMail, FiArrowRight } from 'react-icons/fi';
import { profile } from '../../data/portfolio';
import { TiltCard } from '../primitives/TiltCard';
import { MagneticButton } from '../primitives/MagneticButton';

function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    const delay = deleting ? 45 : 90;

    const t = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setTimeout(() => setDeleting(true), 1400);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === '') {
          setDeleting(false);
          setIndex((i) => i + 1);
        }
      }
    }, delay);

    return () => clearTimeout(t);
  }, [text, deleting, index, words]);

  return text;
}

const codeFragments = [
  { text: 'const engineer = true;', top: '8%', left: '2%', delay: 0 },
  { text: 'while(problem){ solve(); }', top: '78%', left: '6%', delay: 1.2 },
  { text: 'return <Future />;', top: '20%', right: '4%', delay: 0.6 },
  { text: 'await ship();', top: '70%', right: '8%', delay: 1.8 },
];

export function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section id="home" className="relative flex min-h-screen items-center px-6 pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
        {/* LEFT */}
        <div className="flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-ink-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-emerald opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-emerald" />
            </span>
            {profile.greeting}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {profile.name.split(' ')[0]}{' '}
            <span className="gradient-text">{profile.name.split(' ')[1]}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-4 h-8 text-xl font-medium text-ink-muted sm:text-2xl"
          >
            <span className="text-ink">{typed}</span>
            <span className="caret" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#projects" variant="primary">
              View Projects <FiArrowRight />
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              Contact Me
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05 }}
            className="mt-10 flex items-center gap-3"
          >
            {[
              { icon: FiGithub, href: profile.socials.github, label: 'GitHub' },
              { icon: FiLinkedin, href: profile.socials.linkedin, label: 'LinkedIn' },
              { icon: FiFacebook, href: profile.socials.facebook, label: 'Facebook' },
              { icon: FiMail, href: `mailto:${profile.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full glass text-ink-muted transition-all hover:scale-110 hover:text-accent-cyan hover:shadow-glow"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — profile showcase */}
        <div className="relative mx-auto h-[28rem] w-full max-w-md sm:h-[34rem]">
          {/* AI mesh backdrop */}
          <div className="absolute inset-0 -z-10">
            <motion.div
              className="absolute inset-0 rounded-full blur-2xl"
              style={{
                background:
                  'conic-gradient(from 0deg, rgba(6,182,212,0.25), rgba(139,92,246,0.25), rgba(20,241,149,0.25), rgba(6,182,212,0.25))',
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />
          </div>

          {/* floating code fragments */}
          {codeFragments.map((frag, i) => (
            <motion.div
              key={i}
              className="absolute hidden rounded-xl glass px-3 py-2 font-mono text-[11px] text-ink-muted sm:block"
              style={{ top: frag.top, left: frag.left, right: frag.right }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
              transition={{
                opacity: { delay: 1 + frag.delay, duration: 0.6 },
                scale: { delay: 1 + frag.delay, duration: 0.6 },
                y: { duration: 5 + i, repeat: Infinity, ease: 'easeInOut' },
              }}
            >
              {frag.text}
            </motion.div>
          ))}

          {/* profile card */}
          <TiltCard max={16} scale={1.03} className="relative h-full w-full">
            <div className="gradient-border relative h-full overflow-hidden rounded-3xl glass-strong shadow-glass">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/10 via-transparent to-accent-violet/10" />

              <div className="relative h-full w-full">
                <img
                  src="https://images.pexels.com/photos/8438922/pexels-photo-8438922.jpeg?auto=compress&cs=tinysrgb&w=900"
                  alt={profile.name}
                  loading="eager"
                  className="h-full w-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-space via-space/30 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="glass-strong rounded-2xl p-4"
                  >
                    <p className="text-sm font-semibold text-ink">{profile.name}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {profile.location} · Open to internships
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-ink-muted">Scroll</span>
        <motion.div
          className="h-8 w-[1px] bg-gradient-to-b from-accent-cyan to-transparent"
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top' }}
        />
      </motion.div>
    </section>
  );
}
