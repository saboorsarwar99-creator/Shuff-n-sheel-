'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase, CartItem, Product } from '@/lib/supabase';
import { getSessionId } from '@/lib/cart';

type CartContextType = {
  items: (CartItem & { product: Product })[];
  count: number;
  total: number;
  addItem: (productId: string, color: string, product: Product) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  loading: boolean;
};

const CartContext = createContext<CartContextType>({
  items: [],
  count: 0,
  total: 0,
  addItem: async () => {},
  removeItem: async () => {},
  updateQuantity: async () => {},
  clearCart: async () => {},
  loading: false,
});

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<(CartItem & { product: Product })[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    const sessionId = getSessionId();
    const { data } = await supabase
      .from('cart_items')
      .select('*, product:products(*)')
      .eq('session_id', sessionId);
    if (data) setItems(data as (CartItem & { product: Product })[]);
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addItem = async (productId: string, color: string, product: Product) => {
    const sessionId = getSessionId();
    const existing = items.find(i => i.product_id === productId && i.color === color);
    if (existing) {
      await updateQuantity(existing.id, existing.quantity + 1);
      return;
    }
    setLoading(true);
    await supabase.from('cart_items').insert({
      session_id: sessionId,
      product_id: productId,
      quantity: 1,
      color,
    });
    await fetchCart();
    setLoading(false);
  };

  const removeItem = async (itemId: string) => {
    await supabase.from('cart_items').delete().eq('id', itemId);
    setItems(prev => prev.filter(i => i.id !== itemId));
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (quantity < 1) return removeItem(itemId);
    await supabase.from('cart_items').update({ quantity }).eq('id', itemId);
    setItems(prev => prev.map(i => i.id === itemId ? { ...i, quantity } : i));
  };

  const clearCart = async () => {
    const sessionId = getSessionId();
    await supabase.from('cart_items').delete().eq('session_id', sessionId);
    setItems([]);
  };

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const total = items.reduce((sum, i) => sum + (i.product?.price || 0) * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, count, total, addItem, removeItem, updateQuantity, clearCart, loading }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
