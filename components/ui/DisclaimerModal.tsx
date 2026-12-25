// ============================================================================
// components/ui/DisclaimerModal.tsx
// Modal xác nhận 16+ hiển thị lần đầu vào /play.
// Trạng thái "đã xác nhận" được lưu ở localStorage (xử lý tại play/page.tsx),
// modal này chỉ nhận props open / onAccept / onDecline và render giao diện.
// Dùng framer-motion cho hiệu ứng mờ + trượt. Backdrop blur, bo góc 4px (cổ điển).
// ============================================================================

'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { DISCLAIMER_MODAL } from '@/lib/constants';
import { Button } from './Button';

interface DisclaimerModalProps {
  open: boolean;
  onAccept: () => void;
  onDecline: () => void;
}

export default function DisclaimerModal({ open, onAccept, onDecline }: DisclaimerModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-night/80 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-[480px] rounded-[4px] border border-ash bg-night/95 p-6 shadow-2xl"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          >
            <h2 className="font-display text-2xl tracking-[0.15em] text-bone">
              {DISCLAIMER_MODAL.title}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-bone/80">
              {DISCLAIMER_MODAL.body}
            </p>

            <ul className="mt-4 space-y-2 text-sm text-bone/80">
              {DISCLAIMER_MODAL.bullets.map((b, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-blood">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button variant="primary" onClick={onAccept} className="flex-1">
                Tôi hiểu — Tiếp tục
              </Button>
              <Button variant="secondary" onClick={onDecline} className="flex-1">
                Quay lại
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
