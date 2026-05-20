import { notFound } from 'next/navigation';
import { supabase, Product } from '@/lib/supabase';
import ProductDetailClient from './ProductDetailClient';

async function getProduct(slug: string) {
  const { data } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  return data as Product | null;
}

async function getRelated(category: string, currentId: string) {
  const { data } = await supabase
    .from('products')
    .select('*')
    .eq('category', category)
    .neq('id', currentId)
    .limit(4);
  return (data || []) as Product[];
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug);
  if (!product) notFound();
  const related = await getRelated(product.category, product.id);
  return <ProductDetailClient product={product} related={related} />;
}
