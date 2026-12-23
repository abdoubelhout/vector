'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { useStore } from './StoreProvider';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact Us' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, openMiniCart, hydrated } = useStore();
  const [query, setQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setMobileOpen(false);
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push('/products');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAF3FF] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandMark />

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-[#EFE9FF] text-[#6538D4]'
                    : 'text-[#171827] hover:bg-[#F6F9FF] hover:text-[#6538D4]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <form
          onSubmit={handleSearch}
          className="relative hidden w-full max-w-xs items-center md:flex"
        >
          <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#777B8C]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search headphones, mice, hubs..."
            aria-label="Search products"
            className="w-full rounded-full border border-[#D5E0F0] bg-[#F6F9FF] py-2 pl-10 pr-4 text-sm text-[#171827] placeholder-[#777B8C] outline-none transition focus:border-[#6538D4] focus:bg-white focus:ring-2 focus:ring-[#6538D4]/15"
          />
        </form>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/products?wishlist=1"
            aria-label="Saved wishlist"
            className="relative inline-flex h-10 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border border-[#D5E0F0] bg-white px-3 text-sm font-medium text-[#171827] transition hover:border-[#6538D4] hover:text-[#6538D4]"
          >
            <Heart className="h-4 w-4" />
            <span className="hidden tabular-nums sm:inline">
              {hydrated ? wishlist.length : 2}
            </span>
          </Link>

          <button
            type="button"
            onClick={openMiniCart}
            aria-label="Open shopping cart"
            className="relative inline-flex h-10 items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#171827] px-4 text-sm font-semibold text-white transition hover:bg-[#6538D4]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#6538D4] px-1.5 font-mono text-[11px] font-semibold tabular-nums text-white">
              {hydrated ? cartCount : 3}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D5E0F0] text-[#171827] transition hover:bg-[#F6F9FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[#EAF3FF] bg-white px-4 pb-5 pt-3 lg:hidden">
          <form onSubmit={handleSearch} className="relative mb-3 flex items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#777B8C]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products mobile"
              className="w-full rounded-full border border-[#D5E0F0] bg-[#F6F9FF] py-2.5 pl-10 pr-4 text-sm text-[#171827] placeholder-[#777B8C] outline-none focus:border-[#6538D4]"
            />
          </form>
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-[#EFE9FF] text-[#6538D4]'
                      : 'text-[#171827] hover:bg-[#F6F9FF]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
