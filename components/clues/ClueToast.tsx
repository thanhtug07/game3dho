// ============================================================================
// components/clues/ClueToast.tsx
// SỬA Ở PROMPT 4: Toast 2 giây "Đã ghi vào sổ tay." (không đánh giá).
// ============================================================================

'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from '@/lib/store/useGameStore';

export default function ClueToast() {
  const toastMessage = useGameStore((s) => s.toastMessage);
  const clearToast = useGameStore((s) => s.clearToast);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      clearToast();
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [toastMessage, clearToast]);

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          key={toastMessage}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none fixed left-1/2 z-40 -translate-x-1/2 rounded border border-bone/25 bg-black/80 px-5 py-2.5 text-center text-xs tracking-wider text-bone shadow-xl backdrop-blur-sm"
          style={{ top: '90px' }}
        >
          {toastMessage}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
