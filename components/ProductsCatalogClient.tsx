'use client';

import { useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  BRANDS,
  CATEGORIES,
  PRODUCTS,
  formatCurrency,
  type CategoryId,
} from '@/lib/catalog';
import { ProductCard } from './ProductCard';
import { useStore } from './StoreProvider';

const ITEMS_PER_PAGE = 6;

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

interface InitialFilters {
  query: string;
  categories: CategoryId[];
  brands: string[];
  maxPrice: number;
  inStockOnly: boolean;
  discountedOnly: boolean;
  topRatedOnly: boolean;
  wishlistOnly: boolean;
  sort: SortOption;
}

function ProductsCatalogInner({ initial }: { initial: InitialFilters }) {
  const router = useRouter();
  const { wishlist } = useStore();

  const [query, setQuery] = useState(initial.query);
  const [selectedCategories, setSelectedCategories] = useState<CategoryId[]>(
    initial.categories,
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>(initial.brands);
  const [maxPrice, setMaxPrice] = useState(initial.maxPrice);
  const [inStockOnly, setInStockOnly] = useState(initial.inStockOnly);
  const [discountedOnly, setDiscountedOnly] = useState(initial.discountedOnly);
  const [topRatedOnly, setTopRatedOnly] = useState(initial.topRatedOnly);
  const [wishlistOnly, setWishlistOnly] = useState(initial.wishlistOnly);
  const [sort, setSort] = useState<SortOption>(initial.sort);
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleCategory = (id: CategoryId) => {
    setPage(1);
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleBrand = (brand: string) => {
    setPage(1);
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((item) => item !== brand) : [...prev, brand],
    );
  };

  const clearAll = () => {
    setQuery('');
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMaxPrice(50000);
    setInStockOnly(false);
    setDiscountedOnly(false);
    setTopRatedOnly(false);
    setWishlistOnly(false);
    setSort('featured');
    setPage(1);
    router.replace('/products');
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (q) {
        const hay = `${product.name} ${product.brand} ${product.categoryLabel} ${product.tagline}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.category)
      ) {
        return false;
      }
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
        return false;
      }
      if (product.price > maxPrice) return false;
      if (inStockOnly && !product.inStock) return false;
      if (discountedOnly && !product.originalPrice) return false;
      if (topRatedOnly && product.rating < 4.8) return false;
      if (wishlistOnly && !wishlist.includes(product.id)) return false;
      return true;
    });

    const sorted = [...list];
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'newest':
        sorted.sort(
          (a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)),
        );
        break;
      default:
        sorted.sort(
          (a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)),
        );
    }
    return sorted;
  }, [
    query,
    selectedCategories,
    selectedBrands,
    maxPrice,
    inStockOnly,
    discountedOnly,
    topRatedOnly,
    wishlistOnly,
    sort,
    wishlist,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const activeChips: { label: string; onRemove: () => void }[] = [];
  if (query.trim()) {
    activeChips.push({ label: `"${query.trim()}"`, onRemove: () => setQuery('') });
  }
  selectedCategories.forEach((catId) => {
    const info = CATEGORIES.find((c) => c.id === catId);
    if (info) {
      activeChips.push({
        label: info.shortLabel,
        onRemove: () => toggleCategory(catId),
      });
    }
  });
  selectedBrands.forEach((brand) => {
    activeChips.push({ label: brand, onRemove: () => toggleBrand(brand) });
  });
  if (maxPrice < 50000) {
    activeChips.push({
      label: `Under ${formatCurrency(maxPrice)}`,
      onRemove: () => setMaxPrice(50000),
    });
  }
  if (inStockOnly) {
    activeChips.push({
      label: 'In Stock',
      onRemove: () => setInStockOnly(false),
    });
  }
  if (discountedOnly) {
    activeChips.push({
      label: 'On Sale',
      onRemove: () => setDiscountedOnly(false),
    });
  }
  if (topRatedOnly) {
    activeChips.push({
      label: '4.8★+',
      onRemove: () => setTopRatedOnly(false),
    });
  }
  if (wishlistOnly) {
    activeChips.push({
      label: 'Saved Wishlist',
      onRemove: () => setWishlistOnly(false),
    });
  }

  const sidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg text-[#171827]">Filters</h2>
        {activeChips.length > 0 ? (
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#6538D4] hover:text-[#382078]"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        ) : null}
      </div>

      {/* Category */}
      <div className="border-t border-[#EAF3FF] pt-5">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6E7E]">
          Category
        </h3>
        <div className="mt-3 space-y-2">
          {CATEGORIES.map((category) => {
            const checked = selectedCategories.includes(category.id);
            return (
              <label
                key={category.id}
                className="flex cursor-pointer items-center justify-between gap-2 text-sm text-[#171827]"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCategory(category.id)}
                    className="h-4 w-4 rounded border-[#D5E0F0] accent-[#6538D4]"
                  />
                  <span>{category.shortLabel}</span>
                </span>
                <span className="font-mono text-xs text-[#777B8C] tabular-nums">
                  {category.count}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Brand */}
      <div className="border-t border-[#EAF3FF] pt-5">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6E7E]">
          Brand
        </h3>
        <div className="mt-3 space-y-2">
          {BRANDS.map((brand) => {
            const checked = selectedBrands.includes(brand);
            return (
              <label
                key={brand}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-[#171827]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleBrand(brand)}
                  className="h-4 w-4 rounded border-[#D5E0F0] accent-[#6538D4]"
                />
                <span>{brand}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div className="border-t border-[#EAF3FF] pt-5">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6E7E]">
            Max Price
          </h3>
          <span className="font-mono text-xs font-semibold tabular-nums text-[#6538D4]">
            {formatCurrency(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={10000}
          max={50000}
          step={500}
          value={maxPrice}
          onChange={(e) => {
            setPage(1);
            setMaxPrice(Number(e.target.value));
          }}
          className="mt-3 w-full accent-[#6538D4]"
        />
        <div className="mt-1 flex justify-between font-mono text-[10px] text-[#777B8C] tabular-nums">
          <span>10,000 DA</span>
          <span>50,000 DA</span>
        </div>
      </div>

      {/* Toggles */}
      <div className="border-t border-[#EAF3FF] pt-5">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6E7E]">
          Availability &amp; Perks
        </h3>
        <div className="mt-3 space-y-2.5 text-sm">
          <label className="flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => {
                setPage(1);
                setInStockOnly(e.target.checked);
              }}
              className="h-4 w-4 rounded border-[#D5E0F0] accent-[#6538D4]"
            />
            <span>In Stock Only</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              checked={discountedOnly}
              onChange={(e) => {
                setPage(1);
                setDiscountedOnly(e.target.checked);
              }}
              className="h-4 w-4 rounded border-[#D5E0F0] accent-[#6538D4]"
            />
            <span>Discounted Offers</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              checked={topRatedOnly}
              onChange={(e) => {
                setPage(1);
                setTopRatedOnly(e.target.checked);
              }}
              className="h-4 w-4 rounded border-[#D5E0F0] accent-[#6538D4]"
            />
            <span>Top Rated (4.8★+)</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              checked={wishlistOnly}
              onChange={(e) => {
                setPage(1);
                setWishlistOnly(e.target.checked);
              }}
              className="h-4 w-4 rounded border-[#D5E0F0] accent-[#6538D4]"
            />
            <span className="inline-flex items-center gap-1.5">
              <Heart className="h-3.5 w-3.5 text-[#6538D4]" />
              Saved Wishlist ({wishlist.length})
            </span>
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Banner Header */}
      <div className="hero-gradient rounded-[28px] border border-[#EAF3FF] px-6 py-8 sm:px-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#6538D4]">
          Vektor Catalog
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl text-[#171827] sm:text-4xl">
              {wishlistOnly ? 'Saved Wishlist' : 'All Hardware & Acoustics'}
            </h1>
            <p className="mt-1 text-sm text-[#6B6E7E] tabular-nums">
              Showing {filteredProducts.length} of {PRODUCTS.length} precision-crafted devices
            </p>
          </div>
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777B8C]" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setPage(1);
                setQuery(e.target.value);
              }}
              placeholder="Filter catalog..."
              aria-label="Filter catalog"
              className="w-full rounded-full border border-[#D5E0F0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#171827] outline-none transition focus:border-[#6538D4] focus:ring-2 focus:ring-[#6538D4]/15"
            />
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-[#D5E0F0] bg-white px-4 py-2 text-xs font-semibold text-[#171827] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#6538D4]" />
            Filters
          </button>

          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EFE9FF] px-3 py-1.5 text-xs font-semibold text-[#6538D4] transition hover:bg-[#E1D4FF]"
            >
              {chip.label}
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="catalog-sort" className="text-xs font-medium text-[#6B6E7E]">
            Sort:
          </label>
          <select
            id="catalog-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="rounded-full border border-[#D5E0F0] bg-white px-4 py-2 text-xs font-semibold text-[#171827] outline-none focus:border-[#6538D4]"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest Arrivals</option>
            <option value="rating">Highest Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {mobileFiltersOpen ? (
        <div className="mt-4 rounded-3xl border border-[#EAF3FF] bg-[#F6F9FF] p-5 lg:hidden">
          {sidebarContent}
        </div>
      ) : null}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-3xl border border-[#EAF3FF] bg-[#F6F9FF] p-6">
            {sidebarContent}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {paginatedProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-[#EAF3FF] bg-[#F6F9FF] px-6 py-16 text-center">
              <p className="font-display text-2xl text-[#171827]">
                No matching products found
              </p>
              <p className="mt-2 max-w-sm text-sm text-[#6B6E7E]">
                Try widening your price range or clearing a few active filters.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#6538D4] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#382078]"
              >
                <RotateCcw className="h-4 w-4" />
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {totalPages > 1 ? (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D5E0F0] bg-white text-[#171827] transition hover:border-[#6538D4] disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setPage(pageNum)}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full font-mono text-sm font-semibold tabular-nums transition ${
                      pageNum === currentPage
                        ? 'bg-[#6538D4] text-white'
                        : 'border border-[#D5E0F0] bg-white text-[#171827] hover:border-[#6538D4]'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next page"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D5E0F0] bg-white text-[#171827] transition hover:border-[#6538D4] disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function ProductsCatalogClient() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category') as CategoryId | null;
  const brandParam = searchParams.get('brand');
  const sortParam = searchParams.get('sort') as SortOption | null;

  const validCategory =
    categoryParam && CATEGORIES.some((c) => c.id === categoryParam)
      ? [categoryParam]
      : [];

  const validSort: SortOption =
    sortParam &&
    ['featured', 'price-asc', 'price-desc', 'rating', 'newest'].includes(sortParam)
      ? sortParam
      : 'featured';

  const initial: InitialFilters = {
    query: searchParams.get('q') || '',
    categories: validCategory,
    brands: brandParam ? [brandParam] : [],
    maxPrice: 50000,
    inStockOnly: false,
    discountedOnly: searchParams.get('discounted') === '1',
    topRatedOnly: false,
    wishlistOnly: searchParams.get('wishlist') === '1',
    sort: validSort,
  };

  return <ProductsCatalogInner key={searchParams.toString()} initial={initial} />;
}
