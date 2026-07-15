import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { projects } from '../../data/portfolio';
import { SectionHeading } from '../primitives/SectionHeading';

export function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work, built to ship"
          description="A curated set of projects where design taste and engineering rigor meet."
        />

        <div className="mt-20 flex flex-col gap-24">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-16 ${
                i % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* ── TEXT ── */}
              <div className="flex w-full flex-col lg:w-5/12">
                {/* index + category */}
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-ink-muted/40">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="h-px w-8 bg-white/15" />
                  <span className="rounded-full glass px-3 py-1 text-xs font-medium text-ink-muted">
                    {p.category}
                  </span>
                </div>

                {/* title */}
                <h3 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl xl:text-5xl">
                  {p.title}
                </h3>

                {/* description */}
                <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {p.description}
                </p>

                {/* tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full glass px-3 py-1.5 text-xs font-medium text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-soft-gradient px-5 py-2.5 text-sm font-semibold text-space shadow-glow transition-shadow hover:shadow-glow-violet"
                  >
                    Live Demo <FiArrowUpRight size={14} />
                  </a>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-semibold text-ink-muted transition-colors hover:text-ink"
                  >
                    <FiGithub size={14} /> Source
                  </a>
                </div>
              </div>

              {/* ── BROWSER MOCKUP ── */}
              <div className="relative w-full lg:w-7/12">
                {/* per-project accent glow */}
                <div
                  className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl opacity-[0.15] blur-3xl"
                  style={{
                    background:
                      i % 3 === 0
                        ? 'radial-gradient(ellipse, #06B6D4, transparent 70%)'
                        : i % 3 === 1
                          ? 'radial-gradient(ellipse, #8B5CF6, transparent 70%)'
                          : 'radial-gradient(ellipse, #14F195, transparent 70%)',
                  }}
                />

                <motion.div
                  whileHover={{ scale: 1.015, y: -4 }}
                  transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                  className="group overflow-hidden rounded-2xl glass-strong shadow-glass"
                >
                  {/* browser chrome */}
                  <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                    <div className="mx-auto flex h-[22px] min-w-0 max-w-[200px] items-center rounded-md glass px-3">
                      <span className="truncate text-[11px] text-ink-muted/50">
                        {p.title.toLowerCase().replace(/\s+/g, '-')}.dev
                      </span>
                    </div>
                  </div>

                  {/* image */}
                  <div className="overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      style={{ aspectRatio: '16/9' }}
                    />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
