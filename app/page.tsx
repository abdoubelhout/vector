import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Headphones,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProductCard } from '@/components/ProductCard';
import { ProductMedia } from '@/components/ProductMedia';
import { PromoGameBanner } from '@/components/PromoGameBanner';
import { NewsletterSection } from '@/components/NewsletterSection';
import { CATEGORIES, PRODUCTS, formatCurrency } from '@/lib/catalog';

const WHY_ITEMS = [
  {
    icon: Truck,
    title: 'Free Express Shipping',
    desc: 'Dispatched within 24 hours from San Francisco with full carrier tracking.',
  },
  {
    icon: ShieldCheck,
    title: '2-Year Vektor Care',
    desc: 'Direct replacement warranty covering drivers, batteries, and frames.',
  },
  {
    icon: RotateCcw,
    title: '30-Day Home Trial',
    desc: 'Test acoustics in your own studio with prepaid returns if it is not right.',
  },
  {
    icon: Award,
    title: 'Individually Calibrated',
    desc: 'Every flagship headphone and speaker passes acoustic sweep verification.',
  },
];

const HOME_REVIEWS = [
  {
    author: 'Elena Vance',
    initials: 'EV',
    role: 'Mixing Engineer · Los Angeles',
    product: 'Vektor Studio ANC Pro',
    quote:
      'The sub-bass control and zero-hiss transparency mode rival wired open-back cans twice the price. Pure studio comfort all day.',
    bg: 'bg-[#EFE9FF] text-[#6538D4]',
  },
  {
    author: 'Marcus Chen',
    initials: 'MC',
    role: 'Trail Runner · Seattle',
    product: 'ChronoPulse Titanium S4',
    quote:
      'Dual-band GPS locks in seconds under dense evergreens and I legitimately charge the watch once every ten days.',
    bg: 'bg-[#DCEBFF] text-[#171827]',
  },
  {
    author: 'Sora Takahashi',
    initials: 'ST',
    role: 'Interior Stylist · Portland',
    product: 'Aura 360 Spatial Speaker',
    quote:
      'Blends effortlessly into my living room shelf while filling the entire open-plan space with crisp, warm acoustic balance.',
    bg: 'bg-[#DCFCE7] text-[#14532D]',
  },
];

export default function HomePage() {
  const flagship = PRODUCTS[0];
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);

  return (
    <div className="min-h-screen bg-white text-[#171827]">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="hero-gradient relative overflow-hidden border-b border-[#EAF3FF]">
          <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D5E0F0] bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6538D4] shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  Series 05 Hardware · Now Shipping
                </span>

                <h1 className="mt-5 font-display text-4xl leading-[1.06] text-[#171827] sm:text-5xl lg:text-6xl">
                  Precision Audio &amp; Desk Gear for Focused Flow.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6B6E7E] sm:text-lg">
                  Anodized acoustics, sapphire titanium wearables, and modular
                  input hardware engineered in San Francisco — built to look
                  calm and perform relentlessly.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 rounded-full bg-[#6538D4] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#382078]"
                  >
                    Shop All Products
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/products/vektor-studio-anc-pro"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D5E0F0] bg-white px-7 py-3.5 text-sm font-semibold text-[#171827] transition hover:border-[#6538D4] hover:text-[#6538D4]"
                  >
                    Explore ANC Pro
                  </Link>
                </div>

                <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-[#D5E0F0]/70 pt-6">
                  <div>
                    <p className="font-display text-2xl text-[#171827] tabular-nums">
                      48 hrs
                    </p>
                    <p className="text-xs text-[#6B6E7E]">ANC Battery</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl text-[#171827] tabular-nums">
                      4.9 ★
                    </p>
                    <p className="text-xs text-[#6B6E7E]">Avg Rating</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl text-[#171827] tabular-nums">
                      2 yr
                    </p>
                    <p className="text-xs text-[#6B6E7E]">Vektor Care</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-[32px] border border-white bg-white p-3 shadow-[0_30px_70px_-30px_rgba(56,32,120,0.3)]">
                  <Link href={`/products/${flagship.slug}`} className="block overflow-hidden rounded-[24px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/hero_headphones_3d.jpg"
                      alt="Vektor Studio ANC Pro Wireless Headphones"
                      referrerPolicy="no-referrer"
                      className="aspect-[16/11] w-full object-cover transition duration-500 hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#F6F9FF] px-5 py-4">
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFE9FF] text-[#6538D4]">
                        <Headphones className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6538D4]">
                          Flagship Release
                        </p>
                        <p className="font-display text-lg text-[#171827]">
                          {flagship.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right tabular-nums">
                        <span className="block font-display text-xl text-[#171827]">
                          {formatCurrency(flagship.price)}
                        </span>
                        <span className="block text-xs text-[#777B8C] line-through">
                          {formatCurrency(flagship.originalPrice || 39900)}
                        </span>
                      </div>
                      <Link
                        href={`/products/${flagship.slug}`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#171827] text-white transition hover:bg-[#6538D4]"
                        aria-label="View Vektor Studio ANC Pro"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Browse Categories */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#6538D4]">
                Departments
              </p>
              <h2 className="mt-2 font-display text-3xl text-[#171827] sm:text-4xl">
                Explore by Category
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6538D4] transition hover:text-[#382078]"
            >
              View Full Catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAF3FF] bg-[#F6F9FF] p-2.5 transition hover:-translate-y-0.5 hover:border-[#BBD7FF] hover:bg-white hover:shadow-md"
              >
                <ProductMedia
                  src={category.image}
                  alt={category.label}
                  fallbackIcon={category.fallbackIcon}
                  className="aspect-square w-full rounded-xl"
                  imgClassName="transition duration-300 group-hover:scale-105"
                  iconSize="sm"
                />
                <div className="mt-3 px-1 pb-1">
                  <h3 className="font-display text-sm leading-tight text-[#171827] group-hover:text-[#6538D4]">
                    {category.shortLabel}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-[#777B8C] tabular-nums">
                    {category.count} item{category.count === 1 ? '' : 's'} · {category.accentNote}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Best Sellers */}
        <section className="mx-auto max-w-7xl px-4 pb-12 pt-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#6538D4]">
                Most Loved
              </p>
              <h2 className="mt-2 font-display text-3xl text-[#171827] sm:text-4xl">
                Best Sellers
              </h2>
            </div>
            <Link
              href="/products?sort=rating"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6538D4] transition hover:text-[#382078]"
            >
              See Top Rated
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Promo Game Banner */}
        <PromoGameBanner />

        {/* Why Shop With Us */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_ITEMS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-3xl border border-[#EAF3FF] bg-[#F6F9FF] p-6"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#6538D4] shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg text-[#171827]">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B6E7E]">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* New Arrivals */}
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#6538D4]">
                Just Landed
              </p>
              <h2 className="mt-2 font-display text-3xl text-[#171827] sm:text-4xl">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/products?sort=newest"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6538D4] transition hover:text-[#382078]"
            >
              Browse All New
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section className="border-t border-[#EAF3FF] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#6538D4]">
                Verified Owners
              </p>
              <h2 className="mt-2 font-display text-3xl text-[#171827] sm:text-4xl">
                Trusted by Creators &amp; Engineers
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HOME_REVIEWS.map((review) => (
                <article
                  key={review.author}
                  className="flex flex-col rounded-3xl border border-[#EAF3FF] bg-[#F6F9FF] p-7"
                >
                  <div className="flex items-center gap-1 text-[#F59E0B]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-[#F59E0B]" />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#171827]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-[#D5E0F0] pt-4">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full font-display text-sm ${review.bg}`}
                    >
                      {review.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#171827]">
                        {review.author}
                      </p>
                      <p className="text-xs text-[#6B6E7E]">
                        {review.role} · {review.product}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <NewsletterSection />
      </main>

      <SiteFooter />
    </div>
  );
}
