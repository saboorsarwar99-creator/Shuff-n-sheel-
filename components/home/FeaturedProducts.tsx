import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/lib/supabase';

export default function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4">
          <div>
            <p className="text-gold text-xs font-body tracking-[0.3em] uppercase mb-2">Handpicked</p>
            <h2 className="font-display text-4xl lg:text-5xl text-stone-900">Featured Pieces</h2>
          </div>
          <Link href="/shop" className="btn-outline-gold shrink-0">
            View All
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3 gap-4 lg:gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] skeleton rounded-sm" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
