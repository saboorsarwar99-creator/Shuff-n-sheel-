'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { getSessionId } from '@/lib/cart';

type WishlistContextType = {
  productIds: string[];
  toggle: (productId: string) => Promise<void>;
  isWishlisted: (productId: string) => boolean;
};

const WishlistContext = createContext<WishlistContextType>({
  productIds: [],
  toggle: async () => {},
  isWishlisted: () => false,
});

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [productIds, setProductIds] = useState<string[]>([]);

  const fetchWishlist = useCallback(async () => {
    const sessionId = getSessionId();
    const { data } = await supabase
      .from('wishlists')
      .select('product_id')
      .eq('session_id', sessionId);
    if (data) setProductIds(data.map(d => d.product_id));
  }, []);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const toggle = async (productId: string) => {
    const sessionId = getSessionId();
    if (productIds.includes(productId)) {
      await supabase.from('wishlists').delete()
        .eq('session_id', sessionId).eq('product_id', productId);
      setProductIds(prev => prev.filter(id => id !== productId));
    } else {
      await supabase.from('wishlists').insert({ session_id: sessionId, product_id: productId });
      setProductIds(prev => [...prev, productId]);
    }
  };

  const isWishlisted = (productId: string) => productIds.includes(productId);

  return (
    <WishlistContext.Provider value={{ productIds, toggle, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
