// ============================================================================
// components/clues/ClueToast.tsx
// Toast hiện giữa màn hình trên (cách đỉnh 100px) khi thu thập manh mối.
// Fade in 300ms, giữ 3 giây, fade out 300ms.
// ============================================================================

'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from '@/lib/store/useGameStore';

export default function ClueToast() {
  const activeToast = useGameStore((s) => s.activeToast);
  const clearToast = useGameStore((s) => s.clearToast);

  useEffect(() => {
    if (!activeToast) return;
    const timer = setTimeout(() => {
      clearToast();
    }, 3300);
    return () => clearTimeout(timer);
  }, [activeToast, clearToast]);

  return (
    <AnimatePresence>
      {activeToast && (
        <motion.div
          key={activeToast.title}
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none fixed left-1/2 z-40 w-[90%] max-w-md -translate-x-1/2 rounded border border-lantern/40 bg-black/85 px-5 py-4 text-center shadow-2xl backdrop-blur-md"
          style={{ top: '100px' }}
        >
          <p className="font-display text-sm uppercase tracking-widest text-lantern">
            {activeToast.title}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-bone">{activeToast.description}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
