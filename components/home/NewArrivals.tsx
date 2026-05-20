import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/lib/supabase';

export default function NewArrivals({ products }: { products: Product[] }) {
  return (
    <section className="py-16 lg:py-24 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-gold text-xs font-body tracking-[0.3em] uppercase mb-3">Just In</p>
          <h2 className="font-display text-4xl lg:text-5xl text-stone-900 mb-4">New Arrivals</h2>
          <div className="divider-gold" />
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
          <Link href="/shop?filter=new" className="btn-black">
            See All New Arrivals
          </Link>
        </div>
      </div>
    </section>
  );
}
