'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Gamepad2,
  Lock,
  ShieldCheck,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { ProductMedia } from '@/components/ProductMedia';
import { formatCurrencyExact, getProductById } from '@/lib/catalog';
import { PROMO_CODE, useStore } from '@/components/StoreProvider';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    subtotal,
    discountApplied,
    discountAmount,
    discountCode,
    total,
    applyPromoCode,
    removeDiscount,
    placeOrder,
    pushToast,
  } = useStore();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleApplyPromo = () => {
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      pushToast('Add an item to your cart before placing an order.', 'warning');
      router.push('/products');
      return;
    }

    setSubmitting(true);
    const record = placeOrder({
      customerName: fullName.trim(),
      phone: phone.trim(),
      shippingAddress: address.trim(),
      paymentMethod: 'cod',
    });
    pushToast(`Order ${record.orderNumber} confirmed!`);
    router.push('/order-confirmation');
  };

  return (
    <div className="min-h-screen bg-[#F6F9FF] text-[#171827]">
      {/* Focused Checkout Header */}
      <header className="border-b border-[#EAF3FF] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link
              href="/cart"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D5E0F0] px-3.5 py-1.5 text-xs font-semibold text-[#171827] transition hover:border-[#6538D4] hover:text-[#6538D4]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Cart
            </Link>
            <BrandMark />
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#14532D]">
            <Lock className="h-3.5 w-3.5" />
            256-Bit SSL
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h1 className="font-display text-3xl text-[#171827] sm:text-4xl">
          Checkout
        </h1>
        <p className="mt-1 text-sm text-[#6B6E7E]">
          Enter your delivery details below to complete your order.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Single Checkout Form */}
          <div className="lg:col-span-7">
            <section className="rounded-3xl border border-[#EAF3FF] bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-xl text-[#171827]">
                Order Details
              </h2>

              <div className="mt-5 space-y-5">
                <div>
                  <label
                    htmlFor="checkout-full-name"
                    className="mb-1.5 block text-xs font-semibold text-[#6B6E7E]"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#D5E0F0] bg-[#F6F9FF] px-4 py-3 text-sm text-[#171827] outline-none transition focus:border-[#6538D4] focus:bg-white focus:ring-2 focus:ring-[#6538D4]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="mb-1.5 block text-xs font-semibold text-[#6B6E7E]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+213 555 000 000"
                    className="w-full rounded-xl border border-[#D5E0F0] bg-[#F6F9FF] px-4 py-3 text-sm text-[#171827] outline-none transition focus:border-[#6538D4] focus:bg-white focus:ring-2 focus:ring-[#6538D4]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="mb-1.5 block text-xs font-semibold text-[#6B6E7E]"
                  >
                    Shipping Address
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={3}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street address, neighborhood, city / wilaya"
                    className="w-full rounded-xl border border-[#D5E0F0] bg-[#F6F9FF] px-4 py-3 text-sm text-[#171827] outline-none transition focus:border-[#6538D4] focus:bg-white focus:ring-2 focus:ring-[#6538D4]/15"
                  />
                </div>

                <div className="border-t border-[#EAF3FF] pt-5">
                  <label
                    htmlFor="checkout-promo"
                    className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B6E7E]"
                  >
                    <Tag className="h-3.5 w-3.5 text-[#6538D4]" />
                    Promo Code
                  </label>

                  {discountApplied ? (
                    <div className="flex items-center justify-between rounded-xl border border-[#15803D]/25 bg-[#DCFCE7] px-4 py-3 text-xs font-semibold text-[#14532D]">
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5" />
                        {discountCode || PROMO_CODE} applied (-10%)
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          removeDiscount();
                          setPromoFeedback(null);
                        }}
                        aria-label="Remove promo code"
                        className="rounded-full p-0.5 hover:bg-white/60"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex gap-2">
                        <input
                          id="checkout-promo"
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder={PROMO_CODE}
                          className="min-w-0 flex-1 rounded-xl border border-[#D5E0F0] bg-[#F6F9FF] px-4 py-3 font-mono text-xs uppercase text-[#171827] outline-none transition focus:border-[#6538D4] focus:bg-white focus:ring-2 focus:ring-[#6538D4]/15"
                        />
                        <button
                          type="button"
                          onClick={handleApplyPromo}
                          className="whitespace-nowrap rounded-xl bg-[#171827] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#6538D4]"
                        >
                          Apply
                        </button>
                      </div>
                      {promoFeedback ? (
                        <p
                          className={`mt-2 text-xs ${
                            promoFeedback.ok ? 'text-[#15803D]' : 'text-[#BA1A1A]'
                          }`}
                        >
                          {promoFeedback.message}
                        </p>
                      ) : null}
                    </>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Sticky Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-8 rounded-3xl border border-[#EAF3FF] bg-white p-6 shadow-sm">
              <h2 className="font-display text-xl text-[#171827]">
                Order Summary
              </h2>

              {discountApplied ? (
                <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#15803D]/25 bg-[#DCFCE7] px-4 py-3 text-xs font-semibold text-[#14532D]">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    {discountCode || PROMO_CODE} Applied (-10%)
                  </span>
                  <span className="font-mono tabular-nums">
                    -{formatCurrencyExact(discountAmount)}
                  </span>
                </div>
              ) : (
                <Link
                  href="/game"
                  className="mt-4 flex items-center justify-between rounded-2xl bg-[#EFE9FF] px-4 py-3 text-xs font-semibold text-[#382078] transition hover:bg-[#E1D4FF]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Gamepad2 className="h-4 w-4 text-[#6538D4]" />
                    Want 10% off? Play the memory game
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#6538D4]" />
                </Link>
              )}

              <ul className="mt-5 max-h-72 space-y-3 overflow-y-auto pr-1">
                {cart.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  return (
                    <li
                      key={`${item.productId}-${item.finish}`}
                      className="flex items-center gap-3"
                    >
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                        <ProductMedia
                          src={product.image}
                          alt={product.name}
                          fallbackIcon={product.fallbackIcon}
                          className="h-full w-full"
                          iconSize="sm"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#171827]">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#777B8C] tabular-nums">
                          {item.finish} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#171827]">
                        {formatCurrencyExact(product.price * item.quantity)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 space-y-2 border-t border-[#EAF3FF] pt-4 text-sm">
                <div className="flex justify-between text-[#6B6E7E]">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-[#171827]">
                    {formatCurrencyExact(subtotal)}
                  </span>
                </div>
                {discountApplied ? (
                  <div className="flex justify-between text-[#15803D]">
                    <span>Memory Discount</span>
                    <span className="tabular-nums">
                      -{formatCurrencyExact(discountAmount)}
                    </span>
                  </div>
                ) : null}
                <div className="flex justify-between text-[#6B6E7E]">
                  <span>Express Delivery</span>
                  <span className="font-semibold text-[#15803D]">Free</span>
                </div>
                <div className="flex justify-between border-t border-[#EAF3FF] pt-3 font-display text-2xl text-[#171827]">
                  <span>Total Due</span>
                  <span className="tabular-nums">{formatCurrencyExact(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || cart.length === 0}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6538D4] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#382078] disabled:opacity-50"
              >
                {submitting
                  ? 'Confirming Order...'
                  : `Place Order · ${formatCurrencyExact(total)}`}
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#6B6E7E]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#15803D]" />
                Protected by 2-Year Vektor Care &amp; 30-day returns
              </p>
            </div>
          </aside>
        </form>
      </main>
    </div>
  );
}
