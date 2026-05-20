'use client';

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, Search, X, ChevronDown } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/lib/supabase';

type Props = { products: Product[] };

const CATEGORIES = [
  { value: '', label: 'All Bags' },
  { value: 'handbag', label: 'Handbags' },
  { value: 'tote', label: 'Tote Bags' },
  { value: 'shoulder', label: 'Shoulder Bags' },
  { value: 'crossbody', label: 'Crossbody Bags' },
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

export default function ShopClient({ products }: Props) {
  const searchParams = useSearchParams();
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [filter, setFilter] = useState(searchParams.get('filter') || '');
  const [sort, setSort] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');

  useEffect(() => {
    setCategory(searchParams.get('category') || '');
    setSearch(searchParams.get('search') || '');
    setFilter(searchParams.get('filter') || '');
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...products];

    if (category) list = list.filter(p => p.category === category);
    if (filter === 'new') list = list.filter(p => p.is_new_arrival);
    if (filter === 'sale') list = list.filter(p => p.is_on_sale);
    if (filter === 'bestseller') list = list.filter(p => p.is_best_seller);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (priceMin) list = list.filter(p => p.price >= Number(priceMin));
    if (priceMax) list = list.filter(p => p.price <= Number(priceMax));

    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
    }

    return list;
  }, [products, category, filter, search, priceMin, priceMax, sort]);

  const clearFilters = () => {
    setCategory('');
    setFilter('');
    setSearch('');
    setPriceMin('');
    setPriceMax('');
  };

  const hasFilters = category || filter || search || priceMin || priceMax;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-beige border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="text-gold text-xs font-body tracking-[0.3em] uppercase mb-2">Our Collection</p>
          <h1 className="font-display text-4xl lg:text-5xl text-stone-900">Shop All Bags</h1>
          <p className="text-stone-500 text-sm font-body mt-2">{filtered.length} products</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search bags..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-stone-200 text-sm font-body text-stone-800 outline-none focus:border-yellow-500"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2.5 border border-stone-200 text-sm font-body text-stone-700 hover:border-gold transition-colors"
            >
              <SlidersHorizontal size={15} />
              Filters
              {hasFilters && <span className="bg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">!</span>}
            </button>

            <div className="relative">
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="appearance-none pl-4 pr-8 py-2.5 border border-stone-200 text-sm font-body text-stone-700 bg-white outline-none focus:border-yellow-500 cursor-pointer"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-cream border border-stone-200 p-6 mb-8 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Category */}
              <div>
                <p className="text-xs font-body tracking-widest uppercase text-stone-700 mb-3">Category</p>
                <div className="space-y-2">
                  {CATEGORIES.map(c => (
                    <label key={c.value} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        name="category"
                        checked={category === c.value}
                        onChange={() => setCategory(c.value)}
                        className="accent-yellow-600"
                      />
                      <span className="text-sm font-body text-stone-600 group-hover:text-gold transition-colors">{c.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Quick Filters */}
              <div>
                <p className="text-xs font-body tracking-widest uppercase text-stone-700 mb-3">Filter By</p>
                <div className="space-y-2">
                  {[
                    { value: '', label: 'All' },
                    { value: 'new', label: 'New Arrivals' },
                    { value: 'sale', label: 'On Sale' },
                    { value: 'bestseller', label: 'Best Sellers' },
                  ].map(f => (
                    <label key={f.value} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        name="filter"
                        checked={filter === f.value}
                        onChange={() => setFilter(f.value)}
                        className="accent-yellow-600"
                      />
                      <span className="text-sm font-body text-stone-600 group-hover:text-gold transition-colors">{f.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <p className="text-xs font-body tracking-widest uppercase text-stone-700 mb-3">Price (SAR)</p>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={priceMin}
                    onChange={e => setPriceMin(e.target.value)}
                    className="w-full border border-stone-200 px-3 py-2 text-sm font-body outline-none focus:border-yellow-500"
                  />
                  <span className="text-stone-400">—</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={priceMax}
                    onChange={e => setPriceMax(e.target.value)}
                    className="w-full border border-stone-200 px-3 py-2 text-sm font-body outline-none focus:border-yellow-500"
                  />
                </div>
              </div>

              {/* Clear */}
              <div className="flex items-end">
                {hasFilters && (
                  <button onClick={clearFilters} className="btn-outline-gold w-full">
                    Clear Filters
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map(c => (
            <button
              key={c.value}
              onClick={() => setCategory(c.value)}
              className={`px-4 py-2 text-xs font-body tracking-widest uppercase transition-all ${
                category === c.value
                  ? 'bg-charcoal text-white'
                  : 'bg-transparent text-stone-600 border border-stone-200 hover:border-stone-400'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="font-display text-3xl text-stone-400 mb-2">No bags found</p>
            <p className="text-sm font-body text-stone-400 mb-6">Try adjusting your filters</p>
            <button onClick={clearFilters} className="btn-gold">Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
