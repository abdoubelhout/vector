'use client';

import Link from 'next/link';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { formatCurrency, type Product } from '@/lib/catalog';
import { ProductMedia } from './ProductMedia';
import { useStore } from './StoreProvider';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact';
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const saved = isInWishlist(product.id);

  const badgeTone =
    product.badge === 'NEW'
      ? 'bg-[#EFE9FF] text-[#6538D4]'
      : product.badge === 'POPULAR'
        ? 'bg-[#DCEBFF] text-[#171827]'
        : 'bg-[#6538D4] text-white';

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#EAF3FF] bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#BBD7FF] hover:shadow-[0_18px_40px_-20px_rgba(56,32,120,0.22)]">
      <div className="relative">
        <Link href={`/products/${product.slug}`} className="block overflow-hidden">
          <ProductMedia
            src={product.image}
            alt={product.name}
            fallbackIcon={product.fallbackIcon}
            seriesCode={product.seriesCode}
            className={variant === 'compact' ? 'aspect-[4/3]' : 'aspect-square'}
            imgClassName="transition duration-500 group-hover:scale-105"
            iconSize={variant === 'compact' ? 'sm' : 'md'}
          />
        </Link>

        {product.badge ? (
          <span
            className={`pointer-events-none absolute left-3.5 top-3.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wide shadow-sm ${badgeTone}`}
          >
            {product.badge}
          </span>
        ) : null}

        {!product.inStock ? (
          <span className="pointer-events-none absolute bottom-3 left-3.5 rounded-full bg-[#171827]/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            Restocking
          </span>
        ) : null}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border bg-white/90 backdrop-blur-sm transition ${
            saved
              ? 'border-[#6538D4] text-[#6538D4]'
              : 'border-white/70 text-[#6B6E7E] hover:border-[#6538D4] hover:text-[#6538D4]'
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-[#6538D4]' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#777B8C]">
          <span className="font-mono uppercase tracking-[0.08em]">
            {product.brand}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-[#171827] tabular-nums">
            <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
            {product.rating.toFixed(1)}
            <span className="text-[#777B8C]">({product.reviewCount})</span>
          </span>
        </div>

        <Link href={`/products/${product.slug}`} className="mt-2 block">
          <h3 className="font-display text-lg leading-snug text-[#171827] transition group-hover:text-[#6538D4]">
            {product.name}
          </h3>
        </Link>

        {variant === 'default' ? (
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#6B6E7E]">
            {product.tagline}
          </p>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="font-display text-xl text-[#171827]">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice ? (
              <span className="text-sm text-[#777B8C] line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            ) : null}
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product.id, 1)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
              product.inStock
                ? 'bg-[#EAF3FF] text-[#171827] hover:bg-[#6538D4] hover:text-white'
                : 'cursor-not-allowed bg-[#F1F5F9] text-[#94A3B8]'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {product.inStock ? 'Add' : 'Out'}
          </button>
        </div>
      </div>
    </article>
  );
}
