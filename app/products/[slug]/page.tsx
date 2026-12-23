import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProductDetailClient } from '@/components/ProductDetailClient';
import { getProductBySlug } from '@/lib/catalog';

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171827]">
      <SiteHeader />
      <main className="flex-1">
        <ProductDetailClient product={product} />
      </main>
      <SiteFooter compact />
    </div>
  );
}
