import { Suspense } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProductsCatalogClient } from '@/components/ProductsCatalogClient';

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171827]">
      <SiteHeader />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#6B6E7E]">
              Loading Vektor catalog...
            </div>
          }
        >
          <ProductsCatalogClient />
        </Suspense>
      </main>
      <SiteFooter compact />
    </div>
  );
}
