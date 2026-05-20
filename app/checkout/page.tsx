'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, CircleCheck as CheckCircle, CreditCard, Truck } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { supabase } from '@/lib/supabase';

const SAUDI_REGIONS = [
  'Riyadh', 'Makkah', 'Madinah', 'Eastern Province', 'Asir',
  'Tabuk', 'Hail', 'Qassim', 'Jazan', 'Najran', 'Al Bahah',
  'Northern Borders', 'Al Jouf', 'Jawf',
];

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const discountParam = Number(searchParams.get('discount') || 0);
  const couponCode = searchParams.get('coupon') || '';

  const { items, total, clearCart } = useCart();
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [loading, setLoading] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    region: '',
    postal_code: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const shippingFee = total >= 500 ? 0 : 30;
  const finalTotal = total + shippingFee - discountParam;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    if (!form.street.trim()) e.street = 'Street address is required';
    if (!form.city.trim()) e.city = 'City is required';
    if (!form.region) e.region = 'Region is required';
    return e;
  };

  const handleSubmit = async () => {
    if (step === 'details') {
      const e = validate();
      if (Object.keys(e).length > 0) {
        setErrors(e);
        return;
      }
      setStep('payment');
      return;
    }

    setLoading(true);
    const orderItems = items.map(item => ({
      product_id: item.product_id,
      name: item.product?.name || '',
      price: item.product?.price || 0,
      quantity: item.quantity,
      color: item.color,
      image: item.product?.images[0] || '',
    }));

    const orderNum = 'SNS-' + Date.now().toString(36).toUpperCase();

    const { error } = await supabase.from('orders').insert({
      order_number: orderNum,
      customer_name: form.name,
      customer_email: form.email,
      customer_phone: form.phone,
      shipping_address: {
        street: form.street,
        city: form.city,
        region: form.region,
        postal_code: form.postal_code,
      },
      items: orderItems,
      subtotal: total,
      shipping_fee: shippingFee,
      discount: discountParam,
      total: finalTotal,
      payment_method: paymentMethod,
      status: 'pending',
      coupon_code: couponCode,
    });

    setLoading(false);
    if (!error) {
      setOrderNumber(orderNum);
      await clearCart();
      setStep('success');
    }
  };

  const Field = ({ label, name, type = 'text', placeholder = '' }: { label: string; name: keyof typeof form; type?: string; placeholder?: string }) => (
    <div>
      <label className="block text-xs font-body tracking-widest uppercase text-stone-600 mb-1.5">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={form[name]}
        onChange={e => { setForm(f => ({ ...f, [name]: e.target.value })); setErrors(er => ({ ...er, [name]: '' })); }}
        className={`w-full border px-4 py-3 text-sm font-body text-stone-800 outline-none focus:border-yellow-500 ${
          errors[name] ? 'border-red-400 bg-red-50' : 'border-stone-200'
        }`}
      />
      {errors[name] && <p className="text-xs text-red-500 mt-1 font-body">{errors[name]}</p>}
    </div>
  );

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4 py-20 animate-fadeIn">
          <CheckCircle size={64} className="text-green-500 mx-auto mb-6" />
          <h1 className="font-display text-4xl text-stone-900 mb-3">Order Confirmed!</h1>
          <p className="text-stone-500 font-body text-sm mb-2">
            Thank you for your order, {form.name}.
          </p>
          <p className="text-stone-500 font-body text-sm mb-6">
            Order number: <span className="font-500 text-stone-900">{orderNumber}</span>
          </p>
          <p className="text-stone-500 font-body text-sm mb-8">
            We&apos;ll send a confirmation to <strong>{form.email}</strong>. Your order will be delivered to {form.city}, {form.region}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="btn-gold">Continue Shopping</Link>
            <a
              href={`https://wa.me/966592821507?text=Hi, I placed an order ${orderNumber} and want to confirm.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-cream border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav className="flex items-center gap-2 text-xs font-body text-stone-400 mb-3">
            <Link href="/" className="hover:text-gold">Home</Link>
            <ChevronRight size={12} />
            <Link href="/cart" className="hover:text-gold">Cart</Link>
            <ChevronRight size={12} />
            <span className="text-stone-600">Checkout</span>
          </nav>
          <h1 className="font-display text-4xl text-stone-900">Checkout</h1>
        </div>
      </div>

      {/* Steps */}
      <div className="border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex">
            {[
              { key: 'details', label: 'Shipping Details' },
              { key: 'payment', label: 'Payment' },
            ].map((s, i) => (
              <div
                key={s.key}
                className={`flex items-center gap-2 py-4 px-6 text-xs font-body tracking-widest uppercase border-b-2 transition-all ${
                  step === s.key
                    ? 'border-gold text-stone-900'
                    : step === 'payment' && s.key === 'details'
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-stone-400'
                }`}
              >
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                  step === s.key ? 'bg-gold text-white' :
                  step === 'payment' && s.key === 'details' ? 'bg-green-500 text-white' :
                  'bg-stone-200 text-stone-500'
                }`}>
                  {step === 'payment' && s.key === 'details' ? '✓' : i + 1}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="lg:grid lg:grid-cols-3 lg:gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 'details' && (
              <div className="space-y-6 animate-fadeIn">
                <h2 className="font-display text-2xl text-stone-900">Shipping Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2"><Field label="Full Name" name="name" placeholder="e.g. Nora Al-Rashidi" /></div>
                  <Field label="Email" name="email" type="email" placeholder="your@email.com" />
                  <Field label="Phone / WhatsApp" name="phone" type="tel" placeholder="+966 5X XXX XXXX" />
                  <div className="sm:col-span-2"><Field label="Street Address" name="street" placeholder="Street name, building number" /></div>
                  <Field label="City" name="city" placeholder="e.g. Makkah" />
                  <div>
                    <label className="block text-xs font-body tracking-widest uppercase text-stone-600 mb-1.5">Region</label>
                    <select
                      value={form.region}
                      onChange={e => { setForm(f => ({ ...f, region: e.target.value })); setErrors(er => ({ ...er, region: '' })); }}
                      className={`w-full border px-4 py-3 text-sm font-body text-stone-800 outline-none focus:border-yellow-500 bg-white ${
                        errors.region ? 'border-red-400' : 'border-stone-200'
                      }`}
                    >
                      <option value="">Select region</option>
                      {SAUDI_REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                    {errors.region && <p className="text-xs text-red-500 mt-1 font-body">{errors.region}</p>}
                  </div>
                  <Field label="Postal Code (Optional)" name="postal_code" />
                </div>
              </div>
            )}

            {step === 'payment' && (
              <div className="space-y-6 animate-fadeIn">
                <h2 className="font-display text-2xl text-stone-900">Payment Method</h2>

                <div className="space-y-3">
                  {[
                    {
                      value: 'cod' as const,
                      icon: Truck,
                      title: 'Cash on Delivery',
                      desc: 'Pay when your order arrives. Available across Saudi Arabia.',
                    },
                    {
                      value: 'card' as const,
                      icon: CreditCard,
                      title: 'Credit / Debit Card',
                      desc: 'Visa, Mastercard, Mada — Secure payment processing.',
                    },
                  ].map(opt => (
                    <label
                      key={opt.value}
                      className={`flex items-center gap-4 p-4 border-2 cursor-pointer transition-all ${
                        paymentMethod === opt.value ? 'border-gold bg-amber-50' : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={opt.value}
                        checked={paymentMethod === opt.value}
                        onChange={() => setPaymentMethod(opt.value)}
                        className="accent-yellow-600"
                      />
                      <opt.icon size={20} className="text-gold shrink-0" />
                      <div>
                        <p className="text-sm font-body font-500 text-stone-900">{opt.title}</p>
                        <p className="text-xs font-body text-stone-400">{opt.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div className="bg-amber-50 border border-amber-200 p-4 text-sm font-body text-amber-700">
                    Card payment will be processed securely at the payment gateway. You&apos;ll be redirected to complete payment.
                  </div>
                )}

                <button
                  onClick={() => setStep('details')}
                  className="text-xs font-body tracking-widest uppercase text-stone-500 hover:text-gold transition-colors"
                >
                  ← Edit Shipping Details
                </button>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="btn-gold w-full mt-8 flex items-center justify-center gap-2"
            >
              {loading ? 'Placing Order...' : step === 'details' ? 'Continue to Payment' : 'Place Order'}
            </button>
          </div>

          {/* Summary */}
          <div className="mt-8 lg:mt-0">
            <div className="bg-cream p-6 sticky top-24">
              <h2 className="font-display text-xl text-stone-900 mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                {items.map(item => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-14 h-14 bg-stone-100 overflow-hidden shrink-0">
                      <img
                        src={item.product?.images[0] || ''}
                        alt={item.product?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-body font-500 text-stone-900 truncate">{item.product?.name}</p>
                      <p className="text-xs font-body text-stone-400">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-xs font-body text-stone-900 shrink-0">
                      SAR {((item.product?.price || 0) * item.quantity).toFixed(0)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-stone-200 pt-4 space-y-2 text-sm font-body">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span><span>SAR {total.toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping</span>
                  <span className={shippingFee === 0 ? 'text-green-600' : ''}>
                    {shippingFee === 0 ? 'Free' : `SAR ${shippingFee}`}
                  </span>
                </div>
                {discountParam > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span><span>-SAR {discountParam.toFixed(0)}</span>
                  </div>
                )}
                <div className="border-t border-stone-200 pt-2 flex justify-between">
                  <span className="font-display text-lg text-stone-900">Total</span>
                  <span className="font-display text-xl text-stone-900">SAR {finalTotal.toFixed(0)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
