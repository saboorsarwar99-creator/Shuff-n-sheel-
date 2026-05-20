'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { supabase, Product } from '@/lib/supabase';
import ProductCard from '@/components/ProductCard';

export default function WishlistPage() {
  const { productIds } = useWishlist();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (productIds.length === 0) {
      setLoading(false);
      return;
    }
    (async () => {
      const { data } = await supabase
        .from('products')
        .select('*')
        .in('id', productIds);
      setProducts((data || []) as Product[]);
      setLoading(false);
    })();
  }, [productIds]);

  if (!loading && productIds.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-sm mx-auto px-4 py-20">
          <Heart size={60} className="text-stone-200 mx-auto mb-6" />
          <h1 className="font-display text-4xl text-stone-900 mb-3">Your Wishlist is Empty</h1>
          <p className="text-stone-500 font-body text-sm mb-8">
            Save your favourite bags to come back to them later.
          </p>
          <Link href="/shop" className="btn-gold">Browse Bags</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-cream border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="text-gold text-xs font-body tracking-[0.3em] uppercase mb-2">Saved</p>
          <h1 className="font-display text-4xl text-stone-900">
            My Wishlist <span className="text-stone-400">({productIds.length})</span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] skeleton" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
