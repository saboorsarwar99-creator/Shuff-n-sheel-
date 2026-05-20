import HeroSection from '@/components/home/HeroSection';
import FeaturedCategories from '@/components/home/FeaturedCategories';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import NewArrivals from '@/components/home/NewArrivals';
import BestSellers from '@/components/home/BestSellers';
import SaleSection from '@/components/home/SaleSection';
import BrandStory from '@/components/home/BrandStory';
import Testimonials from '@/components/home/Testimonials';
import InstagramFeed from '@/components/home/InstagramFeed';
import { supabase, Product } from '@/lib/supabase';

async function getProducts() {
  const { data } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });
  return (data || []) as Product[];
}

export default async function HomePage() {
  const products = await getProducts();

  const featured = products.filter(p => p.is_featured).slice(0, 6);
  const newArrivals = products.filter(p => p.is_new_arrival).slice(0, 4);
  const bestSellers = products.filter(p => p.is_best_seller).slice(0, 4);
  const onSale = products.filter(p => p.is_on_sale).slice(0, 4);

  return (
    <>
      <HeroSection />
      <FeaturedCategories />
      <FeaturedProducts products={featured} />
      <BrandStory />
      <NewArrivals products={newArrivals} />
      <BestSellers products={bestSellers} />
      <SaleSection products={onSale} />
      <Testimonials />
      <InstagramFeed />
    </>
  );
}
