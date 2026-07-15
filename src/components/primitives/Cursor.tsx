import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function Cursor() {
  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  const ringXs = useSpring(ringX, { damping: 30, stiffness: 250, mass: 0.5 });
  const ringYs = useSpring(ringY, { damping: 30, stiffness: 250, mass: 0.5 });
  const dotXs = useSpring(dotX, { damping: 40, stiffness: 600 });
  const dotYs = useSpring(dotY, { damping: 40, stiffness: 600 });

  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) {
      setHidden(true);
      return;
    }

    const move = (e: MouseEvent) => {
      ringX.set(e.clientX - 16);
      ringY.set(e.clientY - 16);
      dotX.set(e.clientX - 3);
      dotY.set(e.clientY - 3);

      const target = e.target as HTMLElement;
      const interactive = target.closest('a, button, input, textarea, [data-cursor]');
      setHovering(Boolean(interactive));
    };

    const down = () => setClicking(true);
    const up = () => setClicking(false);
    const leave = () => setHidden(true);
    const enter = () => setHidden(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
    };
  }, [ringX, ringY, dotX, dotY]);

  if (hidden) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 rounded-full"
        style={{
          x: ringXs,
          y: ringYs,
          border: '1.5px solid',
          borderImage: 'linear-gradient(135deg, #06B6D4, #8B5CF6) 1',
          boxShadow: '0 0 12px rgba(6,182,212,0.4)',
        }}
        animate={{
          scale: hovering ? 1.6 : clicking ? 0.8 : 1,
          opacity: hovering ? 0.9 : 0.6,
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-accent-cyan"
        style={{ x: dotXs, y: dotYs, boxShadow: '0 0 8px rgba(6,182,212,0.8)' }}
        animate={{ scale: clicking ? 0.5 : 1 }}
      />
    </>
  );
}
