import { Suspense } from 'react';
import ShopClient from './ShopClient';
import { supabase, Product } from '@/lib/supabase';

async function getProducts() {
  const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
  return (data || []) as Product[];
}

export default async function ShopPage() {
  const products = await getProducts();
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center"><p className="font-display text-2xl text-stone-400">Loading...</p></div>}>
      <ShopClient products={products} />
    </Suspense>
  );
}
