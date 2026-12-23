'use client';

import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Package,
  Sparkles,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProductMedia } from '@/components/ProductMedia';
import { formatCurrencyExact } from '@/lib/catalog';
import { useStore, type OrderRecord } from '@/components/StoreProvider';

const FALLBACK_ORDER: OrderRecord = {
  orderNumber: '#VK-2026-8491',
  placedAt: 'March 23, 2026',
  customerName: 'Alex Mercer',
  email: 'alex.mercer@studio.io',
  shippingAddress: '410 Townsend St, Suite 320',
  city: 'San Francisco',
  state: 'CA',
  postalCode: '94107',
  paymentMethod: 'card',
  cardLast4: '4242',
  items: [
    {
      productId: 'prod-anc-pro',
      name: 'Vektor Studio ANC Pro',
      finish: 'Arctic Mist',
      quantity: 1,
      unitPrice: 33500,
      image: '/images/hero_headphones_3d.jpg',
      fallbackIcon: 'headphones',
    },
    {
      productId: 'prod-chronopulse-s4',
      name: 'ChronoPulse Titanium S4',
      finish: 'Raw Titanium',
      quantity: 1,
      unitPrice: 45500,
      image: '/images/prod_smartwatch.jpg',
      fallbackIcon: 'watch',
    },
    {
      productId: 'prod-hyperglide-mouse',
      name: 'HyperGlide Pro 8K Mouse',
      finish: 'Cloud White',
      quantity: 1,
      unitPrice: 10500,
      image: '/images/prod_mouse.jpg',
      fallbackIcon: 'mouse',
    },
  ],
  subtotal: 89500,
  discount: 8950,
  discountCode: 'VEKTOR-MEM10',
  shipping: 0,
  total: 80550,
};

export default function OrderConfirmationPage() {
  const { lastOrder } = useStore();
  const order = lastOrder || FALLBACK_ORDER;

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F9FF] text-[#171827]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6">
        <div className="overflow-hidden rounded-[32px] border border-[#EAF3FF] bg-white shadow-sm">
          <div className="hero-gradient border-b border-[#EAF3FF] px-6 py-10 text-center sm:px-10">
            <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-[#DCFCE7] text-[#15803D] shadow-sm">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#6538D4]">
              Order Confirmed · {order.orderNumber}
            </p>
            <h1 className="mt-2 font-display text-3xl text-[#171827] sm:text-4xl">
              Thank You, {order.customerName}!
            </h1>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#6B6E7E]">
              {order.phone ? (
                <>
                  We will contact you on{' '}
                  <span className="font-semibold text-[#171827]">{order.phone}</span>{' '}
                  to confirm delivery.
                </>
              ) : (
                <>
                  A confirmation receipt has been sent to{' '}
                  <span className="font-semibold text-[#171827]">{order.email}</span>.
                </>
              )}{' '}
              Your hardware is queued for express dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 border-b border-[#EAF3FF] px-6 py-6 sm:grid-cols-3 sm:px-10">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B6E7E]">
                <MapPin className="h-3.5 w-3.5 text-[#6538D4]" />
                Shipping To
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#171827]">
                {order.customerName}
              </p>
              <p className="text-xs text-[#6B6E7E]">
                {order.shippingAddress}
                {order.city || order.state || order.postalCode ? (
                  <>
                    <br />
                    {[order.city, order.state, order.postalCode].filter(Boolean).join(', ')}
                  </>
                ) : null}
              </p>
            </div>
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B6E7E]">
                <Package className="h-3.5 w-3.5 text-[#6538D4]" />
                Estimated Arrival
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#171827]">
                2–3 Business Days
              </p>
              <p className="text-xs text-[#6B6E7E]">
                Placed {order.placedAt}
              </p>
            </div>
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B6E7E]">
                <Sparkles className="h-3.5 w-3.5 text-[#6538D4]" />
                Payment Method
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#171827]">
                {order.paymentMethod === 'card'
                  ? `Card ending in ${order.cardLast4 || '4242'}`
                  : 'Cash on Delivery'}
              </p>
              <p className="text-xs text-[#15803D]">
                {order.paymentMethod === 'card' ? 'Authorized' : 'Due at arrival'}
              </p>
            </div>
          </div>

          <div className="px-6 py-6 sm:px-10">
            <h2 className="font-display text-lg text-[#171827]">
              Items Ordered
            </h2>
            <ul className="mt-4 divide-y divide-[#EAF3FF]">
              {order.items.map((item) => (
                <li
                  key={`${item.productId}-${item.finish}`}
                  className="flex items-center gap-4 py-3.5"
                >
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                    <ProductMedia
                      src={item.image}
                      alt={item.name}
                      fallbackIcon={item.fallbackIcon}
                      className="h-full w-full"
                      iconSize="sm"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-base text-[#171827]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#6B6E7E] tabular-nums">
                      {item.finish} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#171827]">
                    {formatCurrencyExact(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 rounded-2xl bg-[#F6F9FF] p-5 text-sm">
              <div className="flex justify-between text-[#6B6E7E]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#171827]">
                  {formatCurrencyExact(order.subtotal)}
                </span>
              </div>
              {order.discount > 0 ? (
                <div className="flex justify-between text-[#15803D]">
                  <span>
                    Promo Discount{' '}
                    {order.discountCode ? `(${order.discountCode})` : ''}
                  </span>
                  <span className="tabular-nums">
                    -{formatCurrencyExact(order.discount)}
                  </span>
                </div>
              ) : null}
              <div className="flex justify-between text-[#6B6E7E]">
                <span>Express Shipping</span>
                <span className="font-semibold text-[#15803D]">Free</span>
              </div>
              <div className="flex justify-between border-t border-[#D5E0F0] pt-3 font-display text-2xl text-[#171827]">
                <span>Total Paid</span>
                <span className="tabular-nums">
                  {formatCurrencyExact(order.total)}
                </span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#6538D4] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#382078]"
              >
                Continue Shopping
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-[#D5E0F0] bg-white px-6 py-3 text-sm font-semibold text-[#171827] transition hover:border-[#6538D4]"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter compact />
    </div>
  );
}
