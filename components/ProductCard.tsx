'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '@/lib/supabase';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const [imgIdx, setImgIdx] = useState(0);
  const [adding, setAdding] = useState(false);
  const { addItem } = useCart();
  const { isWishlisted, toggle } = useWishlist();

  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : null;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    setAdding(true);
    await addItem(product.id, product.colors[0] || '', product);
    setAdding(false);
  };

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    await toggle(product.id);
  };

  return (
    <div className="product-card group relative bg-white">
      <Link href={`/product/${product.slug}`}>
        {/* Image */}
        <div className="relative overflow-hidden bg-stone-50 aspect-[3/4]">
          <img
            src={product.images[imgIdx] || product.images[0] || 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg'}
            alt={product.name}
            className="product-card-img w-full h-full object-cover"
            onMouseEnter={() => product.images[1] && setImgIdx(1)}
            onMouseLeave={() => setImgIdx(0)}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.is_new_arrival && (
              <span className="bg-charcoal text-white text-[10px] font-body tracking-widest uppercase px-2 py-1">
                New
              </span>
            )}
            {product.is_on_sale && discount && (
              <span className="bg-gold text-white text-[10px] font-body tracking-widest uppercase px-2 py-1">
                -{discount}%
              </span>
            )}
            {product.is_best_seller && (
              <span className="bg-stone-800 text-white text-[10px] font-body tracking-widest uppercase px-2 py-1">
                Bestseller
              </span>
            )}
          </div>

          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            className="absolute top-3 right-3 w-8 h-8 bg-white shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold hover:text-white"
          >
            <Heart
              size={15}
              className={isWishlisted(product.id) ? 'fill-gold text-gold' : 'text-stone-600'}
            />
          </button>

          {/* Add to Cart overlay */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              disabled={adding}
              className="w-full btn-black flex items-center justify-center gap-2 py-3"
            >
              <ShoppingBag size={14} />
              {adding ? 'Adding...' : 'Add to Cart'}
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-[10px] text-stone-400 font-body tracking-widest uppercase mb-1">
            {product.category === 'handbag' ? 'Handbag' :
             product.category === 'tote' ? 'Tote Bag' :
             product.category === 'shoulder' ? 'Shoulder Bag' : 'Crossbody'}
          </p>
          <h3 className="font-display text-lg text-stone-900 leading-tight mb-2 group-hover:text-yellow-700 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          {product.review_count > 0 && (
            <div className="flex items-center gap-1 mb-2">
              <div className="flex">
                {[1,2,3,4,5].map(s => (
                  <Star
                    key={s}
                    size={11}
                    className={s <= Math.round(product.rating) ? 'fill-yellow-500 text-yellow-500' : 'text-stone-300'}
                  />
                ))}
              </div>
              <span className="text-[10px] text-stone-400 font-body">({product.review_count})</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="font-body font-500 text-stone-900">
              SAR {product.price.toLocaleString()}
            </span>
            {product.original_price && (
              <span className="font-body text-sm text-stone-400 line-through">
                SAR {product.original_price.toLocaleString()}
              </span>
            )}
          </div>

          {/* Color dots */}
          {product.colors.length > 0 && (
            <div className="flex gap-1.5 mt-2">
              {product.colors.slice(0, 4).map(color => (
                <div
                  key={color}
                  className="w-3 h-3 rounded-full border border-stone-300"
                  style={{ backgroundColor: colorToHex(color) }}
                  title={color}
                />
              ))}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
}

function colorToHex(name: string): string {
  const map: Record<string, string> = {
    Black: '#0A0A0A', White: '#FFFFFF', Cream: '#FFFDD0', Beige: '#F5F0E8',
    Camel: '#C19A6B', Gold: '#C9A84C', Tan: '#D2B48C', Brown: '#795548',
    Cognac: '#9B2335', Burgundy: '#800020', Navy: '#001F5B', Pink: '#FFB6C1',
    Rose: '#FF007F', Sand: '#C2B280', Ivory: '#FFFFF0', Blush: '#FFB7C5',
    Grey: '#9E9E9E', Red: '#D32F2F', Terracotta: '#C75B39', Olive: '#808000',
    Natural: '#F5DEB3', Champagne: '#F7E7CE', Nude: '#E8BCAC', Emerald: '#50C878',
    'Rose Gold': '#B76E79', 'Midnight Blue': '#003366',
  };
  return map[name] || '#C4C4C4';
}
