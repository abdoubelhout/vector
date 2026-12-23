import Link from 'next/link';
import { BrandMark } from './BrandMark';

interface SiteFooterProps {
  compact?: boolean;
}

export function SiteFooter({ compact = false }: SiteFooterProps) {
  if (compact) {
    return (
      <footer className="border-t border-[#EAF3FF] bg-[#F6F9FF]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <BrandMark />
            <span className="hidden h-4 w-px bg-[#D5E0F0] sm:inline-block" />
            <p className="text-xs text-[#6B6E7E]">
              © 2026 Vektor Electronics Inc. All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#6B6E7E]">
            <Link href="/products" className="transition hover:text-[#6538D4]">
              Catalog
            </Link>
            <Link href="/game" className="transition hover:text-[#6538D4]">
              Discount Game
            </Link>
            <Link href="/about" className="transition hover:text-[#6538D4]">
              About
            </Link>
            <Link href="/contact" className="transition hover:text-[#6538D4]">
              Support
            </Link>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-[#171827] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandMark inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A4A8BA]">
              Precision spatial audio, titanium wearables, and modular desk
              hardware engineered in San Francisco for focused creators and
              everyday listeners.
            </p>
            <p className="mt-5 font-mono text-xs text-[#8D92A6]">
              742 Innovation Way, San Francisco, CA 94107
              <br />
              support@vektor.tech · +1 (415) 890-4420
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#BBD7FF]">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D1D5E2]">
              <li>
                <Link href="/products?category=headphones" className="transition hover:text-white">
                  Headphones
                </Link>
              </li>
              <li>
                <Link href="/products?category=smartwatches" className="transition hover:text-white">
                  Smartwatches
                </Link>
              </li>
              <li>
                <Link href="/products?category=speakers" className="transition hover:text-white">
                  Speakers
                </Link>
              </li>
              <li>
                <Link href="/products?category=gaming" className="transition hover:text-white">
                  Gaming Gear
                </Link>
              </li>
              <li>
                <Link href="/products?category=computer" className="transition hover:text-white">
                  Desk Hardware
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#BBD7FF]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D1D5E2]">
              <li>
                <Link href="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact &amp; Showroom
                </Link>
              </li>
              <li>
                <Link href="/game" className="transition hover:text-white">
                  10% Memory Challenge
                </Link>
              </li>
              <li>
                <Link href="/products?discounted=1" className="transition hover:text-white">
                  Special Offers
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#BBD7FF]">
              Guarantees
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-[#D1D5E2]">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <p className="font-semibold text-white">Free Express Delivery</p>
                <p className="mt-1 text-[#A4A8BA]">On every direct storefront order</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <p className="font-semibold text-white">2-Year Vektor Care</p>
                <p className="mt-1 text-[#A4A8BA]">Hardware swap protection</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <p className="font-semibold text-white">30-Day Returns</p>
                <p className="mt-1 text-[#A4A8BA]">Prepaid label, zero hassle</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <p className="font-semibold text-white">256-Bit SSL</p>
                <p className="mt-1 text-[#A4A8BA]">Encrypted checkout flow</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#8D92A6] sm:flex-row">
          <p>© 2026 Vektor Electronics Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Terms of Sale
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Warranty Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
