'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronRight,
  Heart,
  Maximize2,
  Minus,
  Package,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from 'lucide-react';
import {
  PRODUCTS,
  formatCurrency,
  type Product,
} from '@/lib/catalog';
import { ProductMedia } from './ProductMedia';
import { ProductCard } from './ProductCard';
import { useStore } from './StoreProvider';

type DetailTab = 'specs' | 'overview' | 'box' | 'reviews';

export function ProductDetailClient({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const saved = isInWishlist(product.id);

  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : product.image
        ? [product.image]
        : [];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState(
    product.finishes[0]?.name || 'Standard',
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>('specs');
  const [zoomOpen, setZoomOpen] = useState(false);

  const activeImageSrc = gallery[activeImageIdx];
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product.id, quantity, selectedFinish, false);
    router.push('/cart');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B6E7E]">
        <Link href="/" className="hover:text-[#6538D4]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/products" className="hover:text-[#6538D4]">
          Products
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/products?category=${product.category}`}
          className="hover:text-[#6538D4]"
        >
          {product.categoryLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-[#171827]">{product.name}</span>
      </nav>

      {/* Main Grid */}
      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Gallery */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[32px] border border-[#EAF3FF] bg-[#F6F9FF]">
            <ProductMedia
              src={activeImageSrc}
              alt={product.name}
              fallbackIcon={product.fallbackIcon}
              seriesCode={product.seriesCode}
              className="aspect-[4/3] w-full"
              iconSize="lg"
            />
            {activeImageSrc ? (
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom product image"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/90 px-3.5 py-2 text-xs font-semibold text-[#171827] shadow-sm backdrop-blur-sm transition hover:border-[#6538D4] hover:text-[#6538D4]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Inspect
              </button>
            ) : null}
          </div>

          {gallery.length > 1 ? (
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {gallery.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`h-20 w-24 shrink-0 overflow-hidden rounded-2xl border-2 transition ${
                    idx === activeImageIdx
                      ? 'border-[#6538D4] shadow-sm'
                      : 'border-[#EAF3FF] opacity-75 hover:opacity-100'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`${product.name} view ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Purchase Column */}
        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#EFE9FF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6538D4]">
              {product.brand} · {product.sku}
            </span>
            <span
              className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                product.inStock
                  ? 'bg-[#DCFCE7] text-[#14532D]'
                  : 'bg-[#FEF3C7] text-[#78350F]'
              }`}
            >
              {product.inStock ? 'In Stock' : 'Restocking'}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl leading-tight text-[#171827] sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1 font-semibold text-[#171827] tabular-nums">
              <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
              {product.rating.toFixed(1)}
            </span>
            <span className="text-[#6B6E7E] tabular-nums">
              {product.reviewCount} verified reviews
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-3 tabular-nums">
            <span className="font-display text-4xl text-[#171827]">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice ? (
              <>
                <span className="text-lg text-[#777B8C] line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
                <span className="rounded-full bg-[#6538D4] px-2.5 py-0.5 font-mono text-xs font-semibold text-white">
                  Save {formatCurrency(product.originalPrice - product.price)}
                </span>
              </>
            ) : null}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#6B6E7E]">
            {product.description}
          </p>

          {/* Finishes */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6B6E7E]">
              Finish:{' '}
              <span className="normal-case tracking-normal text-[#171827]">
                {selectedFinish}
              </span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {product.finishes.map((finish) => {
                const active = finish.name === selectedFinish;
                return (
                  <button
                    key={finish.name}
                    type="button"
                    onClick={() => setSelectedFinish(finish.name)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? 'border-[#6538D4] bg-[#EFE9FF] text-[#382078]'
                        : 'border-[#D5E0F0] bg-white text-[#171827] hover:border-[#6538D4]'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-[#171827]/15"
                      style={{ backgroundColor: finish.hex }}
                    />
                    {finish.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="inline-flex h-12 items-center rounded-full border border-[#D5E0F0] bg-[#F6F9FF] px-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#171827] transition hover:bg-white"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-8 text-center font-mono text-sm font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#171827] transition hover:bg-white"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => addToCart(product.id, quantity, selectedFinish)}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#6538D4] px-6 text-sm font-semibold text-white transition hover:bg-[#382078] disabled:cursor-not-allowed disabled:bg-[#94A3B8]"
            >
              <ShoppingBag className="h-4 w-4" />
              {product.inStock ? 'Add to Cart' : 'Currently Restocking'}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition ${
                saved
                  ? 'border-[#6538D4] bg-[#EFE9FF] text-[#6538D4]'
                  : 'border-[#D5E0F0] bg-white text-[#171827] hover:border-[#6538D4]'
              }`}
            >
              <Heart className={`h-5 w-5 ${saved ? 'fill-[#6538D4]' : ''}`} />
            </button>
          </div>

          {product.inStock ? (
            <button
              type="button"
              onClick={handleBuyNow}
              className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#171827] text-sm font-semibold text-white transition hover:bg-[#382078]"
            >
              Buy Now — Express Checkout
            </button>
          ) : null}

          {/* Guarantees */}
          <div className="mt-6 grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl border border-[#EAF3FF] bg-[#F6F9FF] p-3 text-center">
              <Truck className="mx-auto h-4 w-4 text-[#6538D4]" />
              <p className="mt-1 text-[11px] font-semibold text-[#171827]">
                Free Delivery
              </p>
              <p className="text-[10px] text-[#6B6E7E]">2–3 Business Days</p>
            </div>
            <div className="rounded-2xl border border-[#EAF3FF] bg-[#F6F9FF] p-3 text-center">
              <ShieldCheck className="mx-auto h-4 w-4 text-[#6538D4]" />
              <p className="mt-1 text-[11px] font-semibold text-[#171827]">
                2-Year Warranty
              </p>
              <p className="text-[10px] text-[#6B6E7E]">Vektor Care</p>
            </div>
            <div className="rounded-2xl border border-[#EAF3FF] bg-[#F6F9FF] p-3 text-center">
              <RotateCcw className="mx-auto h-4 w-4 text-[#6538D4]" />
              <p className="mt-1 text-[11px] font-semibold text-[#171827]">
                30-Day Returns
              </p>
              <p className="text-[10px] text-[#6B6E7E]">Prepaid Label</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <section className="mt-14">
        <div className="flex flex-wrap gap-2 border-b border-[#EAF3FF] pb-3">
          {(
            [
              { id: 'specs', label: 'Technical Specs' },
              { id: 'overview', label: 'Overview' },
              { id: 'box', label: "What's in the Box" },
              { id: 'reviews', label: `Reviews (${product.reviews.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-[#6538D4] text-white'
                  : 'bg-[#F6F9FF] text-[#6B6E7E] hover:text-[#171827]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-3xl border border-[#EAF3FF] bg-[#F6F9FF] p-6 sm:p-8">
          {activeTab === 'specs' ? (
            <dl className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-4 border-b border-[#D5E0F0] pb-3"
                >
                  <dt className="text-sm text-[#6B6E7E]">{spec.label}</dt>
                  <dd className="text-right font-mono text-xs font-semibold tabular-nums text-[#171827]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          {activeTab === 'overview' ? (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 text-sm leading-relaxed text-[#171827] lg:col-span-7">
                {product.overviewParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="lg:col-span-5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6538D4]">
                  Key Highlights
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#171827]">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFE9FF] text-[#6538D4]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          {activeTab === 'box' ? (
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {product.inTheBox.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-[#EAF3FF] bg-white px-4 py-3.5 text-sm font-medium text-[#171827]"
                >
                  <Package className="h-4 w-4 shrink-0 text-[#6538D4]" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}

          {activeTab === 'reviews' ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {product.reviews.map((review) => (
                <article
                  key={review.id}
                  className="rounded-2xl border border-[#EAF3FF] bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EFE9FF] font-display text-xs text-[#6538D4]">
                        {review.initials}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#171827]">
                          {review.author}
                        </p>
                        <p className="text-xs text-[#777B8C]">{review.role}</p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-[#777B8C]">
                      {review.date}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]"
                      />
                    ))}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#171827]">
                    {review.comment}
                  </p>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* Related */}
      <section className="mt-16 pb-8">
        <h2 className="font-display text-2xl text-[#171827] sm:text-3xl">
          Pair With Your Setup
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} variant="compact" />
          ))}
        </div>
      </section>

      {/* Zoom Lightbox */}
      <AnimatePresence>
        {zoomOpen && activeImageSrc ? (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
            <motion.button
              type="button"
              aria-label="Close zoom overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomOpen(false)}
              className="absolute inset-0 bg-[#171827]/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative z-10 max-h-[88vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-white p-2 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#171827] shadow-md transition hover:bg-[#6538D4] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeImageSrc}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="max-h-[84vh] w-full rounded-2xl object-contain bg-[#EAF3FF]"
              />
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
