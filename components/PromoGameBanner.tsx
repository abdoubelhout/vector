'use client';

import Link from 'next/link';
import { ArrowRight, Gamepad2, Sparkles } from 'lucide-react';
import { useStore } from './StoreProvider';

export function PromoGameBanner() {
  const { openGameIntro } = useStore();

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="promo-gradient relative overflow-hidden rounded-[32px] p-8 text-white shadow-[0_24px_60px_-24px_rgba(56,32,120,0.45)] sm:p-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#BBD7FF]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#CEBDFF]/20 blur-3xl" />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#BBD7FF]">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Store Perk
            </span>
            <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Beat the Memory Grid. Save 10% Instantly.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E2D9FF] sm:text-base">
              Before checking out, test your memory against 8 pairs of Vektor
              hardware. Finish the board and unlock promo code{' '}
              <span className="font-mono font-semibold text-white">
                VEKTOR-MEM10
              </span>{' '}
              right in your cart.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openGameIntro}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#382078] transition hover:bg-[#EAF3FF]"
              >
                <Gamepad2 className="h-4 w-4" />
                Play for 10% Off
              </button>
              <Link
                href="/game"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Jump Straight In
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-2 backdrop-blur-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/promo_setup_banner.jpg"
                alt="Curated Vektor minimal desk hardware setup"
                referrerPolicy="no-referrer"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/20 bg-[#171827]/75 px-4 py-2.5 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#BBD7FF]">
                    Reward Code
                  </p>
                  <p className="font-mono text-sm font-semibold text-white">
                    VEKTOR-MEM10
                  </p>
                </div>
                <span className="rounded-full bg-[#DCFCE7] px-3 py-1 font-mono text-xs font-semibold text-[#14532D] tabular-nums">
                  -10% OFF
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
