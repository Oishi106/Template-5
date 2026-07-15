import { motion } from 'framer-motion';
import { education } from '../../data/portfolio';
import { SectionHeading } from '../primitives/SectionHeading';

export function Education() {
  return (
    <section id="education" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Education"
          title="An academic path, charted"
          description="The institutions and milestones that shaped how I think about systems and software."
        />

        <div className="relative mt-16 pl-8 sm:pl-12">
          <div className="absolute left-0 top-2 bottom-2 w-px">
            <div className="h-full w-full bg-gradient-to-b from-accent-cyan via-accent-violet to-accent-emerald opacity-40" />
          </div>

          {education.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative mb-10 last:mb-0"
            >
              <div className="absolute -left-[2.1rem] top-1.5 sm:-left-[3.1rem]">
                <motion.span
                  className="block h-4 w-4 rounded-full bg-soft-gradient"
                  animate={{ boxShadow: [
                    '0 0 0 0 rgba(6,182,212,0.5)',
                    '0 0 0 8px rgba(6,182,212,0)',
                  ] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                />
                <span className="absolute inset-0 rounded-full bg-accent-cyan/30 blur-md" />
              </div>

              <div className="gradient-border rounded-3xl glass p-6 transition-transform duration-300 group-hover:scale-[1.02]">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan">
                  {item.year}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-0.5 text-sm font-medium text-ink-muted">{item.place}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
