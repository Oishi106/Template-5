import { motion } from 'framer-motion';
import { skillCategories } from '../../data/portfolio';
import { SectionHeading } from '../primitives/SectionHeading';
import { TiltCard } from '../primitives/TiltCard';

export function Skills() {
  return (
    <section id="skills" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="A toolkit for building the future"
          description="Floating widgets — each a domain I work in, with the tools I reach for most."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard max={10} scale={1.02} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-3xl glass p-6">
                  <div
                    className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(400px circle at 50% 0%, ${cat.accent}22, transparent 60%)`,
                    }}
                  />

                  <div className="relative flex items-center gap-3">
                    <div
                      className="grid h-12 w-12 place-items-center rounded-2xl glass-strong"
                      style={{ boxShadow: `0 0 24px ${cat.accent}33` }}
                    >
                      <cat.icon size={22} style={{ color: cat.accent }} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-ink">{cat.title}</h3>
                      <p className="text-xs text-ink-muted">{cat.skills.length} core tools</p>
                    </div>
                  </div>

                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {cat.skills.map((s, j) => (
                      <motion.span
                        key={s.name}
                        initial={{ opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + j * 0.06, duration: 0.4 }}
                        className="inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
                      >
                        <s.icon size={13} style={{ color: cat.accent }} />
                        {s.name}
                      </motion.span>
                    ))}
                  </div>

                  <motion.div
                    className="pointer-events-none absolute bottom-4 right-4 h-2 w-2 rounded-full"
                    style={{ background: cat.accent }}
                    animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
