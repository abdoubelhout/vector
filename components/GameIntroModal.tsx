'use client';

import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Clock,
  Gamepad2,
  Percent,
  Sparkles,
  X,
} from 'lucide-react';
import { formatCurrencyExact } from '@/lib/catalog';
import { useStore } from './StoreProvider';

export function GameIntroModal() {
  const router = useRouter();
  const { isGameIntroOpen, closeGameIntro, subtotal } = useStore();
  const potentialSavings = subtotal > 0 ? Math.round(subtotal * 0.1) : 8950;

  return (
    <AnimatePresence>
      {isGameIntroOpen ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <motion.button
            type="button"
            aria-label="Close promotional modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeGameIntro}
            className="absolute inset-0 bg-[#171827]/60 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="game-intro-title"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-[28px] bg-white shadow-2xl"
          >
            <div className="modal-gradient relative px-7 pb-8 pt-7 text-white">
              <button
                type="button"
                onClick={closeGameIntro}
                aria-label="Dismiss game prompt"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#BBD7FF]">
                <Sparkles className="h-3.5 w-3.5" />
                Bonus Checkout Challenge
              </span>

              <div className="mt-5 flex items-center gap-4">
                <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-inner">
                  <Gamepad2 className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h2 id="game-intro-title" className="font-display text-2xl sm:text-3xl leading-tight">
                    Play &amp; Unlock 10% Off Your Order
                  </h2>
                  <p className="mt-1 text-sm text-[#E2D9FF]">
                    Match 8 pairs in 30 seconds with up to 3 mistakes allowed.
                  </p>
                </div>
              </div>
            </div>

            <div className="px-7 py-6">
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-[#EAF3FF] bg-[#F6F9FF] p-3.5 text-center">
                  <Clock className="mx-auto h-4 w-4 text-[#6538D4]" />
                  <p className="mt-1.5 font-display text-base text-[#171827] tabular-nums">
                    30s
                  </p>
                  <p className="text-[11px] text-[#6B6E7E]">Max 3 Mistakes</p>
                </div>
                <div className="rounded-2xl border border-[#EAF3FF] bg-[#F6F9FF] p-3.5 text-center">
                  <Percent className="mx-auto h-4 w-4 text-[#6538D4]" />
                  <p className="mt-1.5 font-display text-base text-[#171827] tabular-nums">
                    10% OFF
                  </p>
                  <p className="text-[11px] text-[#6B6E7E]">Instant Reward</p>
                </div>
                <div className="rounded-2xl border border-[#15803D]/20 bg-[#DCFCE7] p-3.5 text-center">
                  <Sparkles className="mx-auto h-4 w-4 text-[#15803D]" />
                  <p className="mt-1.5 font-display text-base text-[#14532D] tabular-nums">
                    {formatCurrencyExact(potentialSavings)}
                  </p>
                  <p className="text-[11px] text-[#14532D]">Est. Savings</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    closeGameIntro();
                    router.push('/game');
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#6538D4] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#382078]"
                >
                  Start Memory Game
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeGameIntro();
                    router.push('/checkout');
                  }}
                  className="inline-flex items-center justify-center rounded-full border border-[#D5E0F0] px-5 py-3 text-sm font-medium text-[#171827] transition hover:border-[#6538D4] hover:text-[#6538D4]"
                >
                  Skip to Checkout
                </button>
              </div>
              <p className="mt-3 text-center text-[11px] text-[#777B8C]">
                Reward code applies automatically once all 8 gadget pairs are matched.
              </p>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
