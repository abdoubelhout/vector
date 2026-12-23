'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  Gamepad2,
  Heart,
  Layers,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { ProductMedia } from '@/components/ProductMedia';
import {
  GAME_GADGETS,
  formatCurrencyExact,
  type FallbackIconName,
} from '@/lib/catalog';
import { PROMO_CODE, useStore } from '@/components/StoreProvider';

const ROUND_DURATION = 30;
const MAX_MISTAKES = 3;
const MEMORIZE_DURATION = 10;
const SHUFFLE_ANIMATION_MS = 1000;

interface DeckCard {
  uid: string;
  pairId: string;
  label: string;
  shortCode: string;
  image?: string;
  fallbackIcon: FallbackIconName;
  isFlipped: boolean;
  isMatched: boolean;
}

type GamePhase = 'memorize' | 'shuffling' | 'playing' | 'won' | 'lost';
type LossReason = 'time' | 'mistakes' | null;

const CONFETTI_PIECES = [
  { id: 0, x: -240, y: -110, rotate: 140, color: '#FDE68A', size: 10, delay: 0.02 },
  { id: 1, x: -180, y: -140, rotate: -210, color: '#BBD7FF', size: 12, delay: 0.06 },
  { id: 2, x: -120, y: -95, rotate: 280, color: '#FFFFFF', size: 8, delay: 0.1 },
  { id: 3, x: -75, y: -155, rotate: -120, color: '#86EFAC', size: 11, delay: 0.04 },
  { id: 4, x: -30, y: -120, rotate: 195, color: '#CEBDFF', size: 9, delay: 0.12 },
  { id: 5, x: 25, y: -150, rotate: -250, color: '#FDE68A', size: 11, delay: 0.05 },
  { id: 6, x: 75, y: -115, rotate: 310, color: '#BBD7FF', size: 10, delay: 0.08 },
  { id: 7, x: 130, y: -145, rotate: -165, color: '#FCA5A5', size: 9, delay: 0.14 },
  { id: 8, x: 185, y: -100, rotate: 220, color: '#86EFAC', size: 12, delay: 0.03 },
  { id: 9, x: 240, y: -135, rotate: -290, color: '#FFFFFF', size: 9, delay: 0.09 },
  { id: 10, x: -210, y: 15, rotate: 160, color: '#CEBDFF', size: 9, delay: 0.16 },
  { id: 11, x: -145, y: -25, rotate: -180, color: '#FDE68A', size: 8, delay: 0.11 },
  { id: 12, x: 155, y: -15, rotate: 240, color: '#BBD7FF', size: 10, delay: 0.13 },
  { id: 13, x: 220, y: 20, rotate: -200, color: '#86EFAC', size: 8, delay: 0.17 },
  { id: 14, x: -95, y: 30, rotate: 120, color: '#FFFFFF', size: 7, delay: 0.18 },
  { id: 15, x: 100, y: 35, rotate: -140, color: '#FDE68A', size: 8, delay: 0.15 },
];

const TEAR_DROPS = [
  { id: 'l1', side: -28, delay: 0, duration: 1.35 },
  { id: 'r1', side: 28, delay: 0.45, duration: 1.35 },
  { id: 'l2', side: -22, delay: 0.75, duration: 1.5 },
  { id: 'r2', side: 22, delay: 1.05, duration: 1.5 },
];

function buildOrderedDeck(): DeckCard[] {
  const doubled: DeckCard[] = [];
  GAME_GADGETS.forEach((gadget) => {
    doubled.push({
      uid: `${gadget.id}-a`,
      pairId: gadget.id,
      label: gadget.label,
      shortCode: gadget.shortCode,
      image: gadget.image,
      fallbackIcon: gadget.fallbackIcon,
      isFlipped: true,
      isMatched: false,
    });
    doubled.push({
      uid: `${gadget.id}-b`,
      pairId: gadget.id,
      label: gadget.label,
      shortCode: gadget.shortCode,
      image: gadget.image,
      fallbackIcon: gadget.fallbackIcon,
      isFlipped: true,
      isMatched: false,
    });
  });
  return doubled;
}

function shuffleCardsOnce(cards: DeckCard[]): DeckCard[] {
  const next = cards.map((card) => ({
    ...card,
    isFlipped: true,
    isMatched: false,
  }));
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function MemoryGamePage() {
  const router = useRouter();
  const { subtotal, unlockAndApplyDiscount } = useStore();

  const [deck, setDeck] = useState<DeckCard[]>(() => buildOrderedDeck());
  const [phase, setPhase] = useState<GamePhase>('memorize');
  const [memorizeSeconds, setMemorizeSeconds] = useState(MEMORIZE_DURATION);
  const [timeLeft, setTimeLeft] = useState(ROUND_DURATION);
  const [mismatchedUids, setMismatchedUids] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [lossReason, setLossReason] = useState<LossReason>(null);
  const [mistakeFlash, setMistakeFlash] = useState(false);

  const hasShuffledRef = useRef(false);
  const lockBoardRef = useRef(false);
  const mismatchTimerRef = useRef<number | null>(null);
  const phaseTimerRef = useRef<number | null>(null);

  const matchedPairs = deck.filter((card) => card.isMatched).length / 2;
  const totalPairs = GAME_GADGETS.length;
  const timerPct = Math.max(0, Math.min(100, (timeLeft / ROUND_DURATION) * 100));
  const isUrgent = phase === 'playing' && timeLeft <= 10;
  const livesLeft = Math.max(0, MAX_MISTAKES - mistakes);
  const savingsAmount = subtotal > 0 ? Math.round(subtotal * 0.1) : 8950;

  // Step 1-3: 5-second memorization countdown, then shuffle ONCE while face-up.
  useEffect(() => {
    if (phase !== 'memorize') return;

    const timer = window.setTimeout(() => {
      if (memorizeSeconds <= 1) {
        if (!hasShuffledRef.current) {
          hasShuffledRef.current = true;
          setDeck((prev) => shuffleCardsOnce(prev));
        }
        setMismatchedUids([]);
        setPhase('shuffling');
      } else {
        setMemorizeSeconds((s) => s - 1);
      }
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [phase, memorizeSeconds]);

  // Step 4-5: After shuffle animation settles, flip all cards face-down in place (no reshuffle).
  useEffect(() => {
    if (phase !== 'shuffling') return;

    const timer = window.setTimeout(() => {
      setDeck((prev) => prev.map((card) => ({ ...card, isFlipped: false })));
      setTimeLeft(ROUND_DURATION);
      lockBoardRef.current = false;
      setPhase('playing');
    }, SHUFFLE_ANIMATION_MS);

    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'playing') return;

    const timer = window.setTimeout(() => {
      if (timeLeft <= 1) {
        lockBoardRef.current = true;
        setTimeLeft(0);
        setLossReason('time');
        setPhase('lost');
      } else {
        setTimeLeft((s) => s - 1);
      }
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [phase, timeLeft]);

  useEffect(() => {
    return () => {
      if (mismatchTimerRef.current !== null) {
        window.clearTimeout(mismatchTimerRef.current);
      }
      if (phaseTimerRef.current !== null) {
        window.clearTimeout(phaseTimerRef.current);
      }
    };
  }, []);

  const clearPendingTimers = () => {
    if (mismatchTimerRef.current !== null) {
      window.clearTimeout(mismatchTimerRef.current);
      mismatchTimerRef.current = null;
    }
    if (phaseTimerRef.current !== null) {
      window.clearTimeout(phaseTimerRef.current);
      phaseTimerRef.current = null;
    }
  };

  const handleRestart = () => {
    clearPendingTimers();
    hasShuffledRef.current = false;
    lockBoardRef.current = false;
    setDeck(buildOrderedDeck());
    setMismatchedUids([]);
    setMistakes(0);
    setAttempts(0);
    setTimeLeft(ROUND_DURATION);
    setMemorizeSeconds(MEMORIZE_DURATION);
    setLossReason(null);
    setMistakeFlash(false);
    setPhase('memorize');
  };

  const handlePreviewWin = () => {
    clearPendingTimers();
    lockBoardRef.current = false;
    setLossReason(null);
    setPhase('won');
  };

  const handlePreviewLose = () => {
    clearPendingTimers();
    lockBoardRef.current = false;
    setLossReason('mistakes');
    setMistakes(MAX_MISTAKES);
    setPhase('lost');
  };

  const handleCardClick = (uid: string) => {
    if (phase !== 'playing' || lockBoardRef.current) return;

    const currentlyFlipped = deck.filter((c) => c.isFlipped && !c.isMatched);
    if (currentlyFlipped.length >= 2) return;

    const target = deck.find((c) => c.uid === uid);
    if (!target || target.isMatched || target.isFlipped) return;

    // Flip only this card's state; preserve exact array order.
    const nextDeck = deck.map((c) =>
      c.uid === uid ? { ...c, isFlipped: true } : c,
    );
    setDeck(nextDeck);

    const activePair = nextDeck.filter((c) => c.isFlipped && !c.isMatched);
    if (activePair.length < 2) return;

    setAttempts((prev) => prev + 1);
    const [firstCard, secondCard] = activePair;

    if (firstCard.pairId === secondCard.pairId) {
      // Mark only isMatched on the two matching cards; order never changes.
      const matchedDeck = nextDeck.map((c) =>
        c.uid === firstCard.uid || c.uid === secondCard.uid
          ? { ...c, isMatched: true, isFlipped: true }
          : c,
      );
      setDeck(matchedDeck);

      if (matchedDeck.every((c) => c.isMatched)) {
        lockBoardRef.current = true;
        phaseTimerRef.current = window.setTimeout(() => {
          setPhase('won');
          phaseTimerRef.current = null;
        }, 420);
      }
    } else {
      const nextMistakes = mistakes + 1;
      const pairUids = [firstCard.uid, secondCard.uid];
      setMistakes(nextMistakes);
      setMismatchedUids(pairUids);
      setMistakeFlash(true);
      lockBoardRef.current = true;

      // Turn only these two unmatched cards face-down in place; never shuffle.
      mismatchTimerRef.current = window.setTimeout(() => {
        setMistakeFlash(false);
        setMismatchedUids([]);
        setDeck((prev) =>
          prev.map((c) =>
            pairUids.includes(c.uid) && !c.isMatched
              ? { ...c, isFlipped: false }
              : c,
          ),
        );
        mismatchTimerRef.current = null;

        if (nextMistakes >= MAX_MISTAKES) {
          setLossReason('mistakes');
          setPhase('lost');
        } else {
          lockBoardRef.current = false;
        }
      }, 680);
    }
  };

  const handleApplyAndCheckout = () => {
    unlockAndApplyDiscount(PROMO_CODE);
    router.push('/checkout');
  };

  return (
    <div className="min-h-screen bg-[#F6F9FF] text-[#171827]">
      {/* Minimal Game Header */}
      <header className="border-b border-[#EAF3FF] bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/cart"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D5E0F0] px-3.5 py-1.5 text-xs font-semibold text-[#171827] transition hover:border-[#6538D4] hover:text-[#6538D4]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Back to Cart</span>
              <span className="sm:hidden">Cart</span>
            </Link>
            <BrandMark />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePreviewWin}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#EFE9FF] px-3 py-1.5 text-xs font-semibold text-[#6538D4] transition hover:bg-[#E1D4FF]"
            >
              <Eye className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Preview Win</span>
              <span className="sm:hidden">Win</span>
            </button>
            <button
              type="button"
              onClick={handlePreviewLose}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FFDAD6]/70 px-3 py-1.5 text-xs font-semibold text-[#93000A] transition hover:bg-[#FFDAD6]"
            >
              <XCircle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Preview Lose</span>
              <span className="sm:hidden">Lose</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <AnimatePresence mode="wait">
          {phase === 'won' ? (
            <motion.section
              key="won-screen"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="mx-auto max-w-2xl overflow-hidden rounded-[32px] bg-white shadow-[0_28px_80px_-24px_rgba(56,32,120,0.42)]"
            >
              <div className="success-gradient relative overflow-hidden px-8 py-14 text-center text-white">
                {/* Confetti Celebration Burst */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  {CONFETTI_PIECES.map((piece) => (
                    <motion.span
                      key={piece.id}
                      initial={{ x: 0, y: 0, opacity: 0, scale: 0, rotate: 0 }}
                      animate={{
                        x: [0, piece.x * 0.65, piece.x],
                        y: [0, piece.y, piece.y + 45],
                        opacity: [0, 1, 1, 0],
                        scale: [0, 1.25, 1, 0.7],
                        rotate: [0, piece.rotate],
                      }}
                      transition={{
                        duration: 1.9,
                        delay: piece.delay,
                        repeat: Infinity,
                        repeatDelay: 1.2,
                        ease: 'easeOut',
                      }}
                      style={{
                        backgroundColor: piece.color,
                        width: piece.size,
                        height: piece.size * 0.65,
                      }}
                      className="absolute rounded-[3px] shadow-sm"
                    />
                  ))}
                </div>

                {/* Pulsing Trophy Halo */}
                <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
                  <motion.span
                    animate={{ scale: [1, 1.38, 1], opacity: [0.55, 0.1, 0.55] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-0 rounded-full bg-[#FDE68A]/35"
                  />
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{
                      scale: 1,
                      rotate: [0, -8, 8, -4, 4, 0],
                      y: [0, -6, 0],
                    }}
                    transition={{
                      scale: { type: 'spring', stiffness: 320, damping: 16 },
                      rotate: { duration: 1.6, repeat: Infinity, repeatDelay: 1.2 },
                      y: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-white/30 bg-white/15 shadow-lg backdrop-blur-sm"
                  >
                    <Trophy className="h-10 w-10 text-[#FDE68A]" />
                  </motion.div>
                </div>

                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 }}
                  className="relative mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BBD7FF]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Victory · Challenge Complete
                </motion.span>
                <motion.h1
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="relative mt-3 font-display text-4xl sm:text-5xl"
                >
                  10% Discount Unlocked!
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.32 }}
                  className="relative mt-2 text-sm text-[#E2D9FF]"
                >
                  Incredible memory — you beat the 30-second clock with{' '}
                  {livesLeft} {livesLeft === 1 ? 'life' : 'lives'} to spare.
                </motion.p>
              </div>

              <div className="px-6 py-8 sm:px-8">
                <div className="grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.28 }}
                    className="rounded-2xl border border-[#EAF3FF] bg-[#F6F9FF] p-3.5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B6E7E]">
                      Discount
                    </p>
                    <p className="mt-1 font-display text-2xl text-[#6538D4] tabular-nums">
                      -10%
                    </p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="rounded-2xl border border-[#15803D]/20 bg-[#DCFCE7] p-3.5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#14532D]">
                      You Save
                    </p>
                    <p className="mt-1 font-display text-2xl text-[#14532D] tabular-nums">
                      {formatCurrencyExact(savingsAmount)}
                    </p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.42 }}
                    className="rounded-2xl border border-[#EAF3FF] bg-[#F6F9FF] p-3.5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B6E7E]">
                      Time Left
                    </p>
                    <p className="mt-1 font-display text-2xl text-[#171827] tabular-nums">
                      {timeLeft}s
                    </p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.49 }}
                    className="rounded-2xl border border-[#EAF3FF] bg-[#F6F9FF] p-3.5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B6E7E]">
                      Mistakes
                    </p>
                    <p className="mt-1 font-display text-2xl text-[#171827] tabular-nums">
                      {mistakes} / {MAX_MISTAKES}
                    </p>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.52 }}
                  className="mt-6 flex items-center justify-between rounded-2xl border-2 border-dashed border-[#6538D4]/40 bg-[#EFE9FF]/60 px-5 py-4"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6538D4]">
                      Unlocked Promo Code
                    </p>
                    <p className="mt-0.5 font-mono text-xl font-semibold tracking-wider text-[#171827]">
                      {PROMO_CODE}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#14532D]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Verified
                  </span>
                </motion.div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleApplyAndCheckout}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#6538D4] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#382078]"
                  >
                    Apply My Discount &amp; Checkout
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D5E0F0] bg-white px-5 py-3.5 text-sm font-semibold text-[#171827] transition hover:border-[#6538D4]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Play Again
                  </button>
                </div>
              </div>
            </motion.section>
          ) : phase === 'lost' ? (
            <motion.section
              key="lost-screen"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="mx-auto max-w-xl overflow-hidden rounded-[32px] border border-[#FFDAD6] bg-white shadow-[0_28px_70px_-24px_rgba(147,0,10,0.22)]"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-[#FFF1F2] via-[#FFFFFF] to-[#EEF2FF] px-8 py-12 text-center">
                {/* Animated Crying Emoji + Tear Drops */}
                <div className="relative mx-auto flex h-32 w-32 items-center justify-center">
                  <motion.span
                    animate={{ scale: [1, 1.14, 1], opacity: [0.4, 0.15, 0.4] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-2 rounded-full bg-[#BAE6FD]/60 blur-lg"
                  />
                  <motion.span
                    role="img"
                    aria-label="Crying face"
                    animate={{
                      y: [0, 6, 0, 4, 0],
                      rotate: [-5, 5, -4, 4, 0],
                      scale: [1, 1.05, 0.98, 1.03, 1],
                    }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="relative select-none text-[84px] leading-none drop-shadow-sm"
                  >
                    😭
                  </motion.span>

                  {/* Falling animated tear droplets */}
                  {TEAR_DROPS.map((drop) => (
                    <motion.span
                      key={drop.id}
                      initial={{ x: drop.side, y: 4, opacity: 0, scale: 0.6 }}
                      animate={{
                        x: drop.side,
                        y: [4, 28, 56],
                        opacity: [0, 0.95, 0],
                        scale: [0.6, 1.1, 0.7],
                      }}
                      transition={{
                        duration: drop.duration,
                        delay: drop.delay,
                        repeat: Infinity,
                        ease: 'easeIn',
                      }}
                      className="pointer-events-none absolute top-14 select-none text-lg"
                    >
                      💧
                    </motion.span>
                  ))}
                </div>

                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#FFDAD6] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93000A]">
                  <XCircle className="h-3.5 w-3.5" />
                  {lossReason === 'time' ? 'Time Expired' : 'Too Many Mistakes'}
                </span>

                <h1 className="mt-3 font-display text-3xl text-[#171827] sm:text-4xl">
                  {lossReason === 'time'
                    ? "Oh no! Time's Up!"
                    : 'Oh no! 3 Mistakes Reached!'}
                </h1>
                <p className="mx-auto mt-2 max-w-sm text-sm text-[#6B6E7E]">
                  {lossReason === 'time'
                    ? 'The 30-second countdown hit zero before all pairs were matched. Give it another shot for 10% off!'
                    : 'You hit the maximum of 3 wrong matches. Take a breath and try again to unlock VEKTOR-MEM10.'}
                </p>
              </div>

              <div className="border-t border-[#EAF3FF] px-6 py-7 sm:px-8">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-2xl border border-[#EAF3FF] bg-[#F6F9FF] p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B6E7E]">
                      Matched
                    </p>
                    <p className="mt-1 font-display text-2xl text-[#171827] tabular-nums">
                      {matchedPairs} / {totalPairs}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#FFDAD6] bg-[#FFF1F2] p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#93000A]">
                      Mistakes
                    </p>
                    <p className="mt-1 font-display text-2xl text-[#BA1A1A] tabular-nums">
                      {mistakes} / {MAX_MISTAKES}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#EAF3FF] bg-[#F6F9FF] p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B6E7E]">
                      Time Left
                    </p>
                    <p className="mt-1 font-display text-2xl text-[#171827] tabular-nums">
                      {formatClock(timeLeft)}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#6538D4] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#382078]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Try Again (30s · 3 Lives)
                  </button>
                  <Link
                    href="/checkout"
                    className="inline-flex items-center justify-center rounded-full border border-[#D5E0F0] bg-white px-5 py-3.5 text-sm font-semibold text-[#171827] transition hover:border-[#6538D4]"
                  >
                    Skip to Checkout
                  </Link>
                </div>
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="playing-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFE9FF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6538D4]">
                    <Gamepad2 className="h-3.5 w-3.5" />
                    30s Challenge · Max 3 Mistakes
                  </span>
                  <h1 className="mt-2 font-display text-3xl text-[#171827] sm:text-4xl">
                    Match All 8 Pairs for 10% Off
                  </h1>
                </div>

                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D5E0F0] bg-white px-4 py-2 text-xs font-semibold text-[#171827] transition hover:border-[#6538D4] hover:text-[#6538D4]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Shuffle &amp; Restart
                </button>
              </div>

              {/* Stats Bar */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                <div className="flex items-center gap-3 rounded-2xl border border-[#EAF3FF] bg-white p-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE9FF] text-[#6538D4]">
                    <Layers className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] text-[#6B6E7E]">Matched Pairs</p>
                    <p className="font-display text-xl text-[#171827] tabular-nums">
                      {matchedPairs} / {totalPairs}
                    </p>
                  </div>
                </div>

                <motion.div
                  animate={mistakeFlash ? { x: [-6, 6, -4, 4, 0] } : { x: 0 }}
                  transition={{ duration: 0.35 }}
                  className={`flex items-center justify-between gap-3 rounded-2xl border p-4 transition-colors ${
                    mistakeFlash || mistakes >= 2
                      ? 'border-[#BA1A1A]/40 bg-[#FFF1F2]'
                      : 'border-[#EAF3FF] bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        mistakes >= 2
                          ? 'bg-[#FFDAD6] text-[#BA1A1A]'
                          : 'bg-[#EAF3FF] text-[#6538D4]'
                      }`}
                    >
                      <Heart className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] text-[#6B6E7E]">Mistakes Left</p>
                      <p className="font-display text-xl text-[#171827] tabular-nums">
                        {mistakes} / {MAX_MISTAKES}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5" aria-label={`${livesLeft} lives remaining`}>
                    {Array.from({ length: MAX_MISTAKES }).map((_, idx) => {
                      const alive = idx < livesLeft;
                      return (
                        <Heart
                          key={idx}
                          className={`h-4 w-4 transition ${
                            alive
                              ? 'fill-[#BA1A1A] text-[#BA1A1A]'
                              : 'text-[#CBD5E1]'
                          }`}
                        />
                      );
                    })}
                  </div>
                </motion.div>

                <motion.div
                  animate={isUrgent ? { scale: [1, 1.02, 1] } : { scale: 1 }}
                  transition={{ duration: 0.8, repeat: isUrgent ? Infinity : 0 }}
                  className={`flex items-center gap-3 rounded-2xl border p-4 transition-colors ${
                    isUrgent
                      ? 'border-[#BA1A1A]/50 bg-[#FFF1F2]'
                      : 'border-[#EAF3FF] bg-white'
                  }`}
                >
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isUrgent
                        ? 'bg-[#FFDAD6] text-[#BA1A1A]'
                        : 'bg-[#DCFCE7] text-[#14532D]'
                    }`}
                  >
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] text-[#6B6E7E]">
                      {phase === 'memorize'
                        ? 'Starts In'
                        : phase === 'shuffling'
                          ? 'Shuffling'
                          : 'Time Remaining'}
                    </p>
                    <p
                      className={`font-display text-xl tabular-nums ${
                        isUrgent ? 'text-[#BA1A1A]' : 'text-[#171827]'
                      }`}
                    >
                      {phase === 'memorize'
                        ? formatClock(memorizeSeconds)
                        : phase === 'shuffling'
                          ? '00:30'
                          : formatClock(timeLeft)}
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Countdown Timer Bar */}
              <div className="mt-4 overflow-hidden rounded-full bg-[#DCEBFF] p-0.5">
                <div
                  className={`h-2.5 rounded-full transition-all duration-700 ${
                    isUrgent ? 'bg-[#BA1A1A]' : 'bg-[#6538D4]'
                  }`}
                  style={{
                    width: `${phase === 'playing' ? timerPct : 100}%`,
                  }}
                />
              </div>

              {phase === 'memorize' ? (
                <div className="mt-4 rounded-2xl border border-[#6538D4]/20 bg-[#EFE9FF] px-4 py-2.5 text-center text-xs font-semibold text-[#382078]">
                  Memorize the positions — cards shuffle once in{' '}
                  {memorizeSeconds}s! Remember: max 3 wrong matches.
                </div>
              ) : phase === 'shuffling' ? (
                <div className="mt-4 rounded-2xl border border-[#6538D4]/20 bg-[#EFE9FF] px-4 py-2.5 text-center text-xs font-semibold text-[#382078]">
                  Shuffling cards into their fixed positions...
                </div>
              ) : (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B6E7E]">
                  <span className="tabular-nums">
                    Attempts made: <strong className="text-[#171827]">{attempts}</strong>
                  </span>
                  <span className={isUrgent ? 'font-semibold text-[#BA1A1A]' : ''}>
                    {isUrgent
                      ? 'Hurry — under 10 seconds left!'
                      : `Match pairs carefully · ${livesLeft} mistake${livesLeft === 1 ? '' : 's'} remaining`}
                  </span>
                </div>
              )}

              {/* 4x4 Grid */}
              <div className="mt-6 grid grid-cols-4 gap-3 sm:gap-4">
                {deck.map((card) => {
                  const isFaceUp =
                    phase === 'memorize' ||
                    phase === 'shuffling' ||
                    card.isMatched ||
                    card.isFlipped;
                  const isMismatched = mismatchedUids.includes(card.uid);
                  const shouldAnimateShuffle =
                    phase === 'memorize' || phase === 'shuffling';

                  return (
                    <motion.button
                      key={card.uid}
                      layout={shouldAnimateShuffle}
                      type="button"
                      animate={isMismatched ? { x: [-5, 5, -4, 4, 0] } : { x: 0 }}
                      transition={
                        shouldAnimateShuffle
                          ? {
                              layout: {
                                type: 'spring',
                                stiffness: 220,
                                damping: 26,
                              },
                            }
                          : { duration: 0.3 }
                      }
                      onClick={() => handleCardClick(card.uid)}
                      aria-label={isFaceUp ? card.label : 'Hidden memory card'}
                      className="perspective-1000 aspect-[4/4.3] w-full focus:outline-none sm:aspect-square"
                    >
                      <div
                        className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
                          isFaceUp ? 'rotate-y-180' : ''
                        }`}
                      >
                        {/* Back */}
                        <div className="backface-hidden card-back-gradient absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-white/25 text-white shadow-md sm:rounded-3xl">
                          <span className="font-display text-2xl sm:text-3xl">
                            V
                          </span>
                          <span className="mt-1 hidden font-mono text-[10px] tracking-[0.16em] text-[#BBD7FF] sm:block">
                            VEKTOR
                          </span>
                        </div>

                        {/* Front */}
                        <div
                          className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col overflow-hidden rounded-2xl border-2 bg-white shadow-sm sm:rounded-3xl ${
                            card.isMatched
                              ? 'border-[#15803D] ring-2 ring-[#DCFCE7]'
                              : isMismatched
                                ? 'border-[#BA1A1A] ring-2 ring-[#FFDAD6]'
                                : 'border-[#EAF3FF]'
                          }`}
                        >
                          <ProductMedia
                            src={card.image}
                            alt={card.label}
                            fallbackIcon={card.fallbackIcon}
                            className="w-full flex-1"
                            iconSize="sm"
                          />
                          <div className="flex items-center justify-between gap-1 bg-white px-2.5 py-2">
                            <span className="truncate text-[10px] font-semibold text-[#171827] sm:text-xs">
                              {card.label}
                            </span>
                            {card.isMatched ? (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                            ) : isMismatched ? (
                              <XCircle className="h-3.5 w-3.5 shrink-0 text-[#BA1A1A]" />
                            ) : (
                              <span className="hidden font-mono text-[9px] text-[#777B8C] sm:inline">
                                {card.shortCode}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
