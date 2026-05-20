import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/lib/supabase';

export default function BestSellers({ products }: { products: Product[] }) {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-gold text-xs font-body tracking-[0.3em] uppercase mb-2">Most Loved</p>
            <h2 className="font-display text-4xl lg:text-5xl text-stone-900">Best Sellers</h2>
          </div>
          <Link href="/shop?filter=bestseller" className="text-xs font-body tracking-widest uppercase text-stone-600 hover:text-gold transition-colors border-b border-stone-300 pb-0.5">
            View All Bestsellers
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] skeleton" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
