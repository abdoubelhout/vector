'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Gamepad2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProductMedia } from '@/components/ProductMedia';
import { formatCurrencyExact, getProductById } from '@/lib/catalog';
import { PROMO_CODE, useStore } from '@/components/StoreProvider';

export default function CartPage() {
  const router = useRouter();
  const {
    cart,
    updateQuantity,
    removeFromCart,
    subtotal,
    discountApplied,
    discountAmount,
    discountCode,
    total,
    applyPromoCode,
    removeDiscount,
    openGameIntro,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  const handleCheckout = () => {
    if (!discountApplied && cart.length > 0) {
      openGameIntro();
    } else {
      router.push('/checkout');
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171827]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#EAF3FF] pb-6">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#6538D4]">
              Shopping Bag
            </p>
            <h1 className="mt-1 font-display text-3xl text-[#171827] sm:text-4xl">
              Your Cart
            </h1>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-[#6538D4] transition hover:text-[#382078]"
          >
            Continue Shopping
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="my-16 flex flex-col items-center justify-center rounded-[32px] border border-[#EAF3FF] bg-[#F6F9FF] px-6 py-20 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#6538D4] shadow-sm">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <h2 className="mt-5 font-display text-2xl text-[#171827]">
              Your shopping cart is empty
            </h2>
            <p className="mt-2 max-w-sm text-sm text-[#6B6E7E]">
              Discover Vektor acoustics, wearables, and desk gear ready for
              express dispatch.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#6538D4] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#382078]"
            >
              Browse Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Cart Items */}
            <div className="space-y-4 lg:col-span-8">
              {!discountApplied ? (
                <div className="promo-gradient flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5 text-white">
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                      <Gamepad2 className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-lg leading-tight">
                        Unlock 10% Off ({formatCurrencyExact(subtotal * 0.1)} savings)
                      </p>
                      <p className="text-xs text-[#E2D9FF]">
                        Play a quick memory round to reveal code {PROMO_CODE}.
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/game"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#382078] transition hover:bg-[#EAF3FF]"
                  >
                    Play Now
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : null}

              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <article
                    key={`${item.productId}-${item.finish}`}
                    className="flex flex-col gap-4 rounded-3xl border border-[#EAF3FF] bg-[#F6F9FF]/60 p-4 sm:flex-row sm:items-center sm:p-5"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      className="h-28 w-full shrink-0 overflow-hidden rounded-2xl sm:w-28"
                    >
                      <ProductMedia
                        src={product.image}
                        alt={product.name}
                        fallbackIcon={product.fallbackIcon}
                        className="h-full w-full"
                        iconSize="sm"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col gap-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6538D4]">
                            {product.brand}
                          </span>
                          <Link
                            href={`/products/${product.slug}`}
                            className="block font-display text-lg text-[#171827] hover:text-[#6538D4]"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs text-[#6B6E7E]">
                            Finish: {item.finish}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.finish)}
                          aria-label={`Remove ${product.name}`}
                          className="rounded-full p-2 text-[#777B8C] transition hover:bg-[#FFDAD6] hover:text-[#BA1A1A]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                        <div className="inline-flex items-center rounded-full border border-[#D5E0F0] bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.finish,
                                item.quantity - 1,
                              )
                            }
                            aria-label="Decrease quantity"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#171827] transition hover:bg-[#EAF3FF]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-8 text-center font-mono text-sm font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.finish,
                                item.quantity + 1,
                              )
                            }
                            aria-label="Increase quantity"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#171827] transition hover:bg-[#EAF3FF]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="text-right tabular-nums">
                          <span className="block font-display text-xl text-[#171827]">
                            {formatCurrencyExact(product.price * item.quantity)}
                          </span>
                          <span className="block text-[11px] text-[#777B8C]">
                            {formatCurrencyExact(product.price)} each
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-3xl border border-[#EAF3FF] bg-[#F6F9FF] p-6">
                <h2 className="font-display text-xl text-[#171827]">
                  Order Summary
                </h2>

                {/* Promo Input */}
                <div className="mt-5">
                  {discountApplied ? (
                    <div className="flex items-center justify-between rounded-2xl border border-[#15803D]/25 bg-[#DCFCE7] px-4 py-3 text-xs font-semibold text-[#14532D]">
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5" />
                        {discountCode} (-10%)
                      </span>
                      <button
                        type="button"
                        onClick={removeDiscount}
                        aria-label="Remove promo code"
                        className="rounded-full p-0.5 hover:bg-white/60"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handlePromoSubmit} className="space-y-2">
                      <label
                        htmlFor="promo-code"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B6E7E]"
                      >
                        <Tag className="h-3.5 w-3.5 text-[#6538D4]" />
                        Promo Code
                      </label>
                      <div className="flex gap-2">
                        <input
                          id="promo-code"
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder={PROMO_CODE}
                          className="min-w-0 flex-1 rounded-full border border-[#D5E0F0] bg-white px-4 py-2 font-mono text-xs uppercase text-[#171827] outline-none focus:border-[#6538D4]"
                        />
                        <button
                          type="submit"
                          className="rounded-full bg-[#171827] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#6538D4]"
                        >
                          Apply
                        </button>
                      </div>
                      {promoFeedback ? (
                        <p
                          className={`text-xs ${
                            promoFeedback.ok ? 'text-[#15803D]' : 'text-[#BA1A1A]'
                          }`}
                        >
                          {promoFeedback.message}
                        </p>
                      ) : null}
                    </form>
                  )}
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#D5E0F0] pt-5 text-sm">
                  <div className="flex justify-between text-[#6B6E7E]">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-[#171827]">
                      {formatCurrencyExact(subtotal)}
                    </span>
                  </div>
                  {discountApplied ? (
                    <div className="flex justify-between text-[#15803D]">
                      <span>Memory Discount (10%)</span>
                      <span className="tabular-nums">
                        -{formatCurrencyExact(discountAmount)}
                      </span>
                    </div>
                  ) : null}
                  <div className="flex justify-between text-[#6B6E7E]">
                    <span>Express Shipping</span>
                    <span className="font-semibold text-[#15803D]">Free</span>
                  </div>
                  <div className="flex justify-between border-t border-[#D5E0F0] pt-3 font-display text-2xl text-[#171827]">
                    <span>Total</span>
                    <span className="tabular-nums">{formatCurrencyExact(total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6538D4] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#382078]"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </button>

                <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#6B6E7E]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#15803D]" />
                  256-bit SSL encrypted checkout &amp; 30-day returns
                </p>
              </div>
            </aside>
          </div>
        )}
      </main>

      <SiteFooter compact />
    </div>
  );
}
