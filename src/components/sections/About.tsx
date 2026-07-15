import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { Reveal } from '../primitives/Reveal';
import { SectionHeading } from '../primitives/SectionHeading';
import { profile } from '../../data/portfolio';

const stats = [
  { label: 'Focus', value: 'Systems & HCI' },
  { label: 'Year', value: 'Junior' },
  { label: 'Availability', value: 'Summer 2026' },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const sx = useSpring(mx, { damping: 30, stiffness: 120 });
  const sy = useSpring(my, { damping: 30, stiffness: 120 });
  const spotlight = useMotionTemplate`radial-gradient(400px circle at ${sx}% ${sy}%, rgba(6,182,212,0.12), transparent 70%)`;

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 100);
    my.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section id="about" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About"
          title="Engineering calm, futuristic software"
          description="I treat every interface like a product — measured, intentional, and built to feel effortless under real load."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div
              ref={ref}
              onMouseMove={onMove}
              className="group relative overflow-hidden rounded-3xl glass p-8 sm:p-10"
            >
              <motion.div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: spotlight }}
              />
              <div className="relative space-y-5">
                <p className="text-lg leading-relaxed text-ink">
                  I'm {profile.name}, a Computer Science & Engineering student obsessed with the
                  space where rigorous systems meet human-centered design.
                </p>
                <p className="leading-relaxed text-ink-muted">
                  My work spans frontend architecture, distributed systems, and applied AI. I've
                  shipped production interfaces with sub-100ms interactions, contributed to
                  open-source tooling, and led teams through hackathons. I care about the details
                  that disappear — the empty states, the keyboard shortcuts, the loading
                  transitions that make software feel alive.
                </p>
                <p className="leading-relaxed text-ink-muted">
                  When I'm not building, I'm reading distributed systems papers, mentoring
                  first-year students, or refining my design system. I'm looking for an internship
                  where craft and engineering rigor are equally valued.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 lg:col-span-2">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div className="gradient-border rounded-3xl glass p-6">
                  <p className="text-xs uppercase tracking-[0.2em] text-ink-muted">{s.label}</p>
                  <p className="mt-2 text-xl font-semibold text-ink">{s.value}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <div className="rounded-3xl bg-soft-gradient p-6 text-space">
                <p className="text-xs uppercase tracking-[0.2em] opacity-70">Currently</p>
                <p className="mt-2 text-lg font-semibold">
                  Building AI tooling & exploring distributed systems
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
