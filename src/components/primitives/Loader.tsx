import { motion } from 'framer-motion';

export function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-space"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-16 w-16">
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-transparent"
            style={{ borderTopColor: '#06B6D4', borderRightColor: '#8B5CF6' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          <motion.span
            className="absolute inset-2 rounded-full border-2 border-transparent"
            style={{ borderBottomColor: '#14F195' }}
            animate={{ rotate: -360 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        <motion.p
          className="text-sm font-medium tracking-[0.3em] text-ink-muted"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          INITIALIZING
        </motion.p>
      </div>
    </motion.div>
  );
}
