import { useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  max?: number;
  scale?: number;
};

export function TiltCard({ children, className = '', max = 12, scale = 1.02 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xs = useSpring(x, { damping: 20, stiffness: 200 });
  const ys = useSpring(y, { damping: 20, stiffness: 200 });

  const rotateX = useTransform(ys, [-0.5, 0.5], [max, -max]);
  const rotateY = useTransform(xs, [-0.5, 0.5], [-max, max]);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
    setHover(false);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      animate={{ scale: hover ? scale : 1 }}
      transition={{ type: 'spring', damping: 20, stiffness: 200 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
