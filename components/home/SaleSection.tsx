import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/lib/supabase';

export default function SaleSection({ products }: { products: Product[] }) {
  return (
    <section className="py-16 lg:py-24 bg-stone-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-10">
          <p className="text-gold text-xs font-body tracking-[0.3em] uppercase mb-3">Limited Time</p>
          <h2 className="font-display text-4xl lg:text-5xl text-white mb-2">Sale</h2>
          <p className="text-stone-400 text-sm font-body">Up to 30% off on selected styles</p>
          <div className="w-12 h-px bg-gold mx-auto mt-4" />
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

        <div className="text-center mt-10">
          <Link href="/shop?filter=sale" className="btn-gold">
            Shop All Sale
          </Link>
        </div>
      </div>
    </section>
  );
}
