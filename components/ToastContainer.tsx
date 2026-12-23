'use client';

import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useStore } from './StoreProvider';

export function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-[90] flex w-[calc(100vw-2.5rem)] max-w-sm flex-col gap-2.5"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const icon =
            toast.tone === 'warning' ? (
              <AlertTriangle className="h-4 w-4 shrink-0 text-[#B45309]" />
            ) : toast.tone === 'info' ? (
              <Info className="h-4 w-4 shrink-0 text-[#6538D4]" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803D]" />
            );

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-[#D5E0F0] bg-white/95 px-4 py-3 text-sm font-medium text-[#171827] shadow-lg backdrop-blur-md"
            >
              {icon}
              <span className="flex-1 leading-snug">{toast.message}</span>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="rounded-full p-1 text-[#777B8C] transition hover:bg-[#EAF3FF] hover:text-[#171827]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
