'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Gamepad2,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { formatCurrencyExact, getProductById } from '@/lib/catalog';
import { ProductMedia } from './ProductMedia';
import { useStore } from './StoreProvider';

export function MiniCartDrawer() {
  const router = useRouter();
  const {
    cart,
    isMiniCartOpen,
    closeMiniCart,
    updateQuantity,
    removeFromCart,
    subtotal,
    discountApplied,
    discountAmount,
    discountCode,
    total,
    openGameIntro,
  } = useStore();

  const handleCheckout = () => {
    closeMiniCart();
    if (!discountApplied && cart.length > 0) {
      openGameIntro();
    } else {
      router.push('/checkout');
    }
  };

  return (
    <AnimatePresence>
      {isMiniCartOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.button
            type="button"
            aria-label="Close shopping cart overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMiniCart}
            className="absolute inset-0 bg-[#171827]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#EAF3FF] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFE9FF] text-[#6538D4]">
                  <ShoppingBag className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="font-display text-lg text-[#171827]">
                    Your Cart
                  </h2>
                  <p className="text-xs text-[#777B8C] tabular-nums">
                    {cart.reduce((sum, i) => sum + i.quantity, 0)} item
                    {cart.reduce((sum, i) => sum + i.quantity, 0) === 1 ? '' : 's'} ready for express shipping
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeMiniCart}
                aria-label="Close cart"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D5E0F0] text-[#6B6E7E] transition hover:bg-[#EAF3FF] hover:text-[#171827]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF3FF] text-[#6538D4]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-xl text-[#171827]">
                    Your cart is empty
                  </h3>
                  <p className="mt-1 max-w-xs text-sm text-[#6B6E7E]">
                    Explore spatial audio, wearables, and smart desk gear built
                    by Vektor Labs.
                  </p>
                  <Link
                    href="/products"
                    onClick={closeMiniCart}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#6538D4] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#382078]"
                  >
                    Browse Products
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {cart.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    return (
                      <li
                        key={`${item.productId}-${item.finish}`}
                        className="flex gap-4 rounded-2xl border border-[#EAF3FF] bg-[#F6F9FF]/60 p-3"
                      >
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={closeMiniCart}
                          className="h-20 w-20 shrink-0 overflow-hidden rounded-xl"
                        >
                          <ProductMedia
                            src={product.image}
                            alt={product.name}
                            fallbackIcon={product.fallbackIcon}
                            className="h-full w-full"
                            iconSize="sm"
                          />
                        </Link>
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                href={`/products/${product.slug}`}
                                onClick={closeMiniCart}
                                className="font-display text-sm text-[#171827] hover:text-[#6538D4]"
                              >
                                {product.name}
                              </Link>
                              <p className="text-xs text-[#777B8C]">{item.finish}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productId, item.finish)}
                              aria-label={`Remove ${product.name}`}
                              className="rounded-lg p-1 text-[#777B8C] transition hover:bg-[#FFDAD6]/60 hover:text-[#BA1A1A]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#D5E0F0] bg-white">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.productId, item.finish, item.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#171827] transition hover:bg-[#EAF3FF]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-6 text-center font-mono text-xs font-semibold tabular-nums text-[#171827]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.productId, item.finish, item.quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#171827] transition hover:bg-[#EAF3FF]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-display text-sm tabular-nums text-[#171827]">
                              {formatCurrencyExact(product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {cart.length > 0 ? (
              <div className="border-t border-[#EAF3FF] bg-[#F6F9FF] px-6 py-5">
                {discountApplied ? (
                  <div className="mb-4 flex items-center justify-between rounded-2xl border border-[#15803D]/25 bg-[#DCFCE7] px-3.5 py-2.5 text-xs font-medium text-[#14532D]">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      {discountCode} active (-10%)
                    </span>
                    <span className="font-mono font-semibold tabular-nums">
                      -{formatCurrencyExact(discountAmount)}
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      closeMiniCart();
                      openGameIntro();
                    }}
                    className="mb-4 flex w-full items-center justify-between gap-3 rounded-2xl bg-[#EFE9FF] px-4 py-3 text-left transition hover:bg-[#E5DBFF]"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#6538D4] text-white">
                        <Gamepad2 className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-xs font-semibold text-[#382078]">
                          Play to unlock 10% OFF
                        </span>
                        <span className="block text-[11px] text-[#6538D4] tabular-nums">
                          Save {formatCurrencyExact(subtotal * 0.1)} in 60 seconds
                        </span>
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#6538D4]" />
                  </button>
                )}

                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-[#6B6E7E]">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-[#171827]">
                      {formatCurrencyExact(subtotal)}
                    </span>
                  </div>
                  {discountApplied ? (
                    <div className="flex items-center justify-between text-[#15803D]">
                      <span>Memory Game Discount</span>
                      <span className="tabular-nums">
                        -{formatCurrencyExact(discountAmount)}
                      </span>
                    </div>
                  ) : null}
                  <div className="flex items-center justify-between text-[#6B6E7E]">
                    <span>Express Shipping</span>
                    <span className="font-medium text-[#15803D]">Free</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#D5E0F0] pt-2.5 font-display text-lg text-[#171827]">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">{formatCurrencyExact(total)}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6538D4] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#382078]"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <Link
                    href="/cart"
                    onClick={closeMiniCart}
                    className="inline-flex w-full items-center justify-center rounded-full border border-[#D5E0F0] bg-white px-5 py-2.5 text-sm font-medium text-[#171827] transition hover:border-[#6538D4] hover:text-[#6538D4]"
                  >
                    View Full Cart
                  </Link>
                </div>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
