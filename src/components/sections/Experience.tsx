import { motion } from 'framer-motion';
import { FiZap } from 'react-icons/fi';
import { SectionHeading } from '../primitives/SectionHeading';
import { MagneticButton } from '../primitives/MagneticButton';

export function Experience() {
  return (
    <section id="experience" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Experience"
          title="Ready for the first chapter"
          description="My professional journey is just beginning — here's where you come in."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-16 overflow-hidden rounded-3xl glass-strong p-8 sm:p-12"
        >
          {/* radar effect */}
          <div className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 sm:block">
            <div className="relative h-48 w-48">
              {[0, 1, 2].map((r) => (
                <motion.span
                  key={r}
                  className="absolute inset-0 rounded-full border border-accent-cyan/40"
                  animate={{ scale: [0.2, 1], opacity: [0.8, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: r,
                    ease: 'easeOut',
                  }}
                />
              ))}
              <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-cyan shadow-glow" />
            </div>
          </div>

          <div className="relative max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent-emerald/15 px-4 py-1.5 text-xs font-semibold text-accent-emerald">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-emerald opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-emerald" />
              </span>
              Available
            </div>

            <h3 className="mt-6 text-3xl font-bold sm:text-4xl">Open For Internship</h3>
            <p className="mt-4 leading-relaxed text-ink-muted">
              I'm actively seeking a Summer 2026 software engineering internship. I bring strong
              fundamentals, a product mindset, and a track record of shipping. If your team values
              craft, ownership, and curiosity — let's talk.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="#contact" variant="primary">
                <FiZap /> Hire Me
              </MagneticButton>
              <MagneticButton href="#projects" variant="ghost">
                See My Work
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
