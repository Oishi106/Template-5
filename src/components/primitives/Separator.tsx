import { motion } from 'framer-motion';

export function Separator({ flip = false }: { flip?: boolean }) {
  const path = flip
    ? 'M0,40 C240,0 480,80 720,40 C960,0 1200,80 1440,40'
    : 'M0,0 C240,40 480,-40 720,0 C960,40 1200,-40 1440,0';

  return (
    <div className="pointer-events-none mx-auto w-full max-w-7xl px-6">
      <svg
        viewBox="0 0 1440 80"
        className="h-16 w-full"
        preserveAspectRatio="none"
        fill="none"
      >
        <motion.path
          d={path}
          stroke="url(#sep-grad)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: 'easeInOut' }}
        />
        <defs>
          <linearGradient id="sep-grad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#06B6D4" />
            <stop offset="0.5" stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#14F195" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
