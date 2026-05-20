'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Star, ChevronRight, Minus, Plus, Share2, Truck, RotateCcw, Shield } from 'lucide-react';
import { Product } from '@/lib/supabase';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import ProductCard from '@/components/ProductCard';

type Props = {
  product: Product;
  related: Product[];
};

export default function ProductDetailClient({ product, related }: Props) {
  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews' | 'shipping'>('description');

  const { addItem } = useCart();
  const { isWishlisted, toggle } = useWishlist();

  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : null;

  const categoryLabel: Record<string, string> = {
    handbag: 'Handbag',
    tote: 'Tote Bag',
    shoulder: 'Shoulder Bag',
    crossbody: 'Crossbody Bag',
  };

  const handleAddToCart = async () => {
    setAdding(true);
    for (let i = 0; i < quantity; i++) {
      await addItem(product.id, selectedColor, product);
    }
    setAdding(false);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const colorHexMap: Record<string, string> = {
    Black: '#0A0A0A', White: '#FFFFFF', Cream: '#FFFDD0', Beige: '#F5F0E8',
    Camel: '#C19A6B', Gold: '#C9A84C', Tan: '#D2B48C', Brown: '#795548',
    Cognac: '#9B2335', Burgundy: '#800020', Navy: '#001F5B', Pink: '#FFB6C1',
    Rose: '#FF007F', Sand: '#C2B280', Ivory: '#FFFFF0', Blush: '#FFB7C5',
    Grey: '#9E9E9E', Red: '#D32F2F', Terracotta: '#C75B39', Olive: '#808000',
    Natural: '#F5DEB3', Champagne: '#F7E7CE', Nude: '#E8BCAC', Emerald: '#50C878',
    'Rose Gold': '#B76E79', 'Midnight Blue': '#003366',
  };

  const mockReviews = [
    { name: 'Nora A.', rating: 5, comment: 'Absolutely beautiful bag! The quality is exceptional.', date: '2 weeks ago' },
    { name: 'Sara M.', rating: 5, comment: 'Fast delivery and stunning packaging. Love it!', date: '1 month ago' },
    { name: 'Lama K.', rating: 4, comment: 'Great quality, exactly as described. Very happy.', date: '1 month ago' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-cream border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs font-body text-stone-400">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link href="/shop" className="hover:text-gold transition-colors">Shop</Link>
            <ChevronRight size={12} />
            <Link href={`/shop?category=${product.category}`} className="hover:text-gold transition-colors">
              {categoryLabel[product.category]}
            </Link>
            <ChevronRight size={12} />
            <span className="text-stone-600">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Images */}
          <div className="flex gap-4">
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex flex-col gap-2 w-16 shrink-0">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImg(i)}
                    className={`aspect-square overflow-hidden border-2 transition-all ${
                      selectedImg === i ? 'border-gold' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Main Image */}
            <div className="relative flex-1 aspect-[3/4] overflow-hidden bg-stone-50 group">
              <img
                src={product.images[selectedImg] || product.images[0] || 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg'}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {product.is_on_sale && discount && (
                <div className="absolute top-4 left-4 bg-gold text-white text-xs font-body px-2 py-1 tracking-widest uppercase">
                  -{discount}%
                </div>
              )}
              {product.is_new_arrival && (
                <div className="absolute top-4 right-4 bg-charcoal text-white text-xs font-body px-2 py-1 tracking-widest uppercase">
                  New
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div>
            <p className="text-gold text-xs font-body tracking-[0.3em] uppercase mb-2">
              {categoryLabel[product.category]}
            </p>
            <h1 className="font-display text-3xl lg:text-4xl text-stone-900 mb-3">{product.name}</h1>

            {/* Rating */}
            {product.review_count > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(s => (
                    <Star
                      key={s}
                      size={14}
                      className={s <= Math.round(product.rating) ? 'fill-yellow-500 text-yellow-500' : 'text-stone-300'}
                    />
                  ))}
                </div>
                <span className="text-sm font-body text-stone-500">{product.rating} ({product.review_count} reviews)</span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-stone-100">
              <span className="font-display text-3xl text-stone-900">SAR {product.price.toLocaleString()}</span>
              {product.original_price && (
                <span className="font-body text-lg text-stone-400 line-through">
                  SAR {product.original_price.toLocaleString()}
                </span>
              )}
              {discount && (
                <span className="bg-red-50 text-red-600 text-xs font-body px-2 py-1">Save {discount}%</span>
              )}
            </div>

            {/* Colors */}
            {product.colors.length > 0 && (
              <div className="mb-6">
                <p className="text-xs font-body tracking-widest uppercase text-stone-700 mb-3">
                  Color: <span className="text-gold">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                        selectedColor === color ? 'border-stone-900 scale-110' : 'border-stone-300'
                      }`}
                      style={{ backgroundColor: colorHexMap[color] || '#C4C4C4' }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-xs font-body tracking-widest uppercase text-stone-700 mb-3">Quantity</p>
              <div className="flex items-center border border-stone-200 w-fit">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-4 py-3 text-stone-600 hover:text-stone-900 transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="px-4 py-3 font-body text-stone-900 min-w-[3rem] text-center border-x border-stone-200">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-4 py-3 text-stone-600 hover:text-stone-900 transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                disabled={adding || added}
                className="btn-gold flex-1 flex items-center justify-center gap-2"
              >
                <ShoppingBag size={16} />
                {added ? 'Added to Cart!' : adding ? 'Adding...' : 'Add to Cart'}
              </button>
              <button
                onClick={() => toggle(product.id)}
                className={`btn-outline-gold sm:w-14 flex items-center justify-center gap-2 ${
                  isWishlisted(product.id) ? 'bg-red-50 border-red-300 text-red-500' : ''
                }`}
              >
                <Heart size={16} className={isWishlisted(product.id) ? 'fill-red-400' : ''} />
                <span className="sm:hidden">Wishlist</span>
              </button>
              <button className="sm:w-14 flex items-center justify-center border border-stone-200 text-stone-600 hover:border-stone-400 transition-colors">
                <Share2 size={16} />
              </button>
            </div>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/966592821507?text=Hi, I'm interested in the ${product.name} (SAR ${product.price})`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-body text-green-700 hover:text-green-600 transition-colors mb-6 pb-6 border-b border-stone-100"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Order via WhatsApp
            </a>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Truck, label: 'Free Delivery', sub: 'Orders over SAR 500' },
                { icon: RotateCcw, label: 'Easy Returns', sub: '14-day return policy' },
                { icon: Shield, label: 'Secure Payment', sub: 'Visa, Mada, COD' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center p-3 bg-cream">
                  <Icon size={18} className="text-gold mx-auto mb-1" />
                  <p className="text-xs font-body font-500 text-stone-800">{label}</p>
                  <p className="text-[10px] font-body text-stone-400 mt-0.5">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-stone-200">
            {(['description', 'reviews', 'shipping'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-xs font-body tracking-widest uppercase transition-colors capitalize ${
                  activeTab === tab
                    ? 'border-b-2 border-gold text-stone-900'
                    : 'text-stone-400 hover:text-stone-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="py-8">
            {activeTab === 'description' && (
              <div className="max-w-2xl">
                <p className="text-sm font-body text-stone-600 leading-relaxed mb-4">{product.description}</p>
                <ul className="space-y-2">
                  {['Premium quality materials', 'Gold-tone hardware', 'Interior slip pocket', 'Magnetic closure', 'Dust bag included'].map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm font-body text-stone-600">
                      <span className="w-1 h-1 bg-gold rounded-full inline-block shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="max-w-2xl space-y-6">
                {mockReviews.map((review, i) => (
                  <div key={i} className="border-b border-stone-100 pb-6">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-body font-500 text-sm text-stone-900">{review.name}</p>
                      <span className="text-xs font-body text-stone-400">{review.date}</span>
                    </div>
                    <div className="flex gap-0.5 mb-2">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={12} className={s <= review.rating ? 'fill-yellow-500 text-yellow-500' : 'text-stone-300'} />
                      ))}
                    </div>
                    <p className="text-sm font-body text-stone-500">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="max-w-2xl space-y-4">
                {[
                  { title: 'Standard Delivery', detail: '3-5 business days across Saudi Arabia' },
                  { title: 'Express Delivery', detail: '1-2 business days (available in major cities)' },
                  { title: 'Free Delivery', detail: 'On all orders above SAR 500' },
                  { title: 'Cash on Delivery', detail: 'Available nationwide' },
                  { title: 'Returns', detail: '14-day return policy on unworn items' },
                ].map(item => (
                  <div key={item.title} className="flex gap-4 py-4 border-b border-stone-100">
                    <div className="w-2 h-2 bg-gold rounded-full mt-1.5 shrink-0" />
                    <div>
                      <p className="text-sm font-body font-500 text-stone-900 mb-1">{item.title}</p>
                      <p className="text-sm font-body text-stone-500">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-3xl text-stone-900">You May Also Like</h2>
              <Link href="/shop" className="text-xs font-body tracking-widest uppercase text-stone-500 hover:text-gold transition-colors">
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
