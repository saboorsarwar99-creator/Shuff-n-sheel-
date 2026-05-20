'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Minus, Plus, X, ShoppingBag, ChevronRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { supabase } from '@/lib/supabase';

export default function CartPage() {
  const { items, count, total, removeItem, updateQuantity } = useCart();
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState<{ code: string; value: number; type: string } | null>(null);
  const [couponError, setCouponError] = useState('');
  const [applyingCoupon, setApplyingCoupon] = useState(false);

  const shippingFee = total >= 500 ? 0 : 30;

  const discount = couponApplied
    ? couponApplied.type === 'percent'
      ? (total * couponApplied.value) / 100
      : couponApplied.value
    : 0;

  const finalTotal = total + shippingFee - discount;

  const applyCoupon = async () => {
    if (!coupon.trim()) return;
    setApplyingCoupon(true);
    setCouponError('');
    const { data } = await supabase
      .from('coupons')
      .select('*')
      .eq('code', coupon.toUpperCase())
      .eq('is_active', true)
      .maybeSingle();

    if (!data) {
      setCouponError('Invalid or expired coupon code.');
    } else if (data.min_order && total < data.min_order) {
      setCouponError(`Minimum order of SAR ${data.min_order} required.`);
    } else {
      setCouponApplied({ code: data.code, value: data.discount_value, type: data.discount_type });
    }
    setApplyingCoupon(false);
  };

  if (count === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-sm mx-auto px-4 py-20">
          <ShoppingBag size={60} className="text-stone-200 mx-auto mb-6" />
          <h1 className="font-display text-4xl text-stone-900 mb-3">Your Cart is Empty</h1>
          <p className="text-stone-500 font-body text-sm mb-8">
            Looks like you haven&apos;t added any bags yet. Explore our collection.
          </p>
          <Link href="/shop" className="btn-gold">Shop Now</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-cream border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav className="flex items-center gap-2 text-xs font-body text-stone-400 mb-3">
            <Link href="/" className="hover:text-gold">Home</Link>
            <ChevronRight size={12} />
            <span className="text-stone-600">Cart</span>
          </nav>
          <h1 className="font-display text-4xl text-stone-900">
            Shopping Cart <span className="text-stone-400">({count})</span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="lg:grid lg:grid-cols-3 lg:gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div key={item.id} className="flex gap-4 py-5 border-b border-stone-100">
                <Link href={`/product/${item.product?.slug}`} className="w-24 sm:w-32 aspect-[3/4] bg-stone-50 shrink-0 overflow-hidden">
                  <img
                    src={item.product?.images[0] || 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg'}
                    alt={item.product?.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <Link href={`/product/${item.product?.slug}`} className="font-display text-xl text-stone-900 hover:text-yellow-700 transition-colors block leading-tight">
                        {item.product?.name}
                      </Link>
                      {item.color && (
                        <p className="text-xs font-body text-stone-400 mt-1">Color: {item.color}</p>
                      )}
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-stone-300 hover:text-stone-500 transition-colors shrink-0 p-1"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="flex items-end justify-between mt-4">
                    <div className="flex items-center border border-stone-200">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-2 text-stone-500 hover:text-stone-900 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-3 py-2 text-sm font-body border-x border-stone-200 min-w-[2.5rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-2 text-stone-500 hover:text-stone-900 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <p className="font-display text-xl text-stone-900">
                      SAR {((item.product?.price || 0) * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <div className="pt-2">
              <Link href="/shop" className="text-xs font-body tracking-widest uppercase text-stone-500 hover:text-gold transition-colors flex items-center gap-1">
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="mt-8 lg:mt-0">
            <div className="bg-cream p-6 sticky top-24">
              <h2 className="font-display text-2xl text-stone-900 mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6 text-sm font-body">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal ({count} items)</span>
                  <span>SAR {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping</span>
                  <span className={shippingFee === 0 ? 'text-green-600' : ''}>
                    {shippingFee === 0 ? 'Free' : `SAR ${shippingFee}`}
                  </span>
                </div>
                {couponApplied && (
                  <div className="flex justify-between text-green-600">
                    <span>Coupon ({couponApplied.code})</span>
                    <span>-SAR {discount.toFixed(0)}</span>
                  </div>
                )}
                <div className="border-t border-stone-200 pt-3 flex justify-between font-500 text-stone-900">
                  <span className="font-display text-lg">Total</span>
                  <span className="font-display text-xl">SAR {finalTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Coupon */}
              <div className="mb-6">
                <p className="text-xs font-body tracking-widest uppercase text-stone-600 mb-2">Coupon Code</p>
                <div className="flex gap-0">
                  <input
                    type="text"
                    placeholder="Enter code"
                    value={coupon}
                    onChange={e => setCoupon(e.target.value)}
                    className="flex-1 border border-stone-200 px-3 py-2.5 text-sm font-body outline-none focus:border-yellow-500 bg-white"
                  />
                  <button
                    onClick={applyCoupon}
                    disabled={applyingCoupon}
                    className="btn-black px-4 py-2.5 text-xs"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-xs text-red-500 mt-1 font-body">{couponError}</p>}
                {couponApplied && <p className="text-xs text-green-600 mt-1 font-body">Coupon applied successfully!</p>}
                <p className="text-xs text-stone-400 font-body mt-1">Try: WELCOME10, SAVE50, VIP20</p>
              </div>

              {shippingFee > 0 && (
                <p className="text-xs text-stone-500 font-body mb-4 bg-amber-50 border border-amber-200 p-2.5 rounded-sm">
                  Add SAR {(500 - total).toFixed(0)} more to get free delivery
                </p>
              )}

              <Link
                href={`/checkout?discount=${discount}&coupon=${couponApplied?.code || ''}`}
                className="btn-gold w-full text-center block"
              >
                Proceed to Checkout
              </Link>

              <div className="flex items-center justify-center gap-2 mt-4 text-xs font-body text-stone-400">
                <span>Secure checkout</span>
                <span>·</span>
                <span>Visa · Mada · COD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
