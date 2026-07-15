import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';
import { certificates } from '../../data/portfolio';
import { SectionHeading } from '../primitives/SectionHeading';

export function Certificates() {
  return (
    <section id="certifications" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified, not just self-taught"
          description="Credentials from the teams that build the infrastructure I rely on."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-3xl glass-strong"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-60 transition-all duration-700 group-hover:scale-110 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-space via-space/50 to-transparent" />
                <div className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full glass-strong text-accent-cyan">
                  <FiAward size={18} />
                </div>
              </div>

              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan">
                  {cert.issuer} · {cert.date}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-ink">{cert.title}</h3>
              </div>

              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
                <div className="absolute -inset-y-4 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-full group-hover:opacity-100" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
