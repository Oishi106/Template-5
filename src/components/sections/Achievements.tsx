import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { achievements } from '../../data/portfolio';
import { SectionHeading } from '../primitives/SectionHeading';

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame: number;
    const start = performance.now();
    const duration = 1600;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * value));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Achievements"
          title="Numbers that compound"
          description="A snapshot of the work, the community, and the recognition so far."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-3xl glass p-8 text-center"
            >
              <div className="pointer-events-none absolute inset-x-0 -top-1/2 h-full bg-soft-gradient opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-10" />

              <motion.div
                className="mx-auto grid h-14 w-14 place-items-center rounded-2xl glass-strong text-accent-cyan"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
              >
                <a.icon size={24} />
              </motion.div>

              <p className="mt-5 text-4xl font-bold gradient-text">
                <Counter value={a.value} suffix={a.suffix} />
              </p>
              <p className="mt-2 text-sm text-ink-muted">{a.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
