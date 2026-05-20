'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, Heart, Search, Menu, X, Phone } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { count } = useCart();
  const { productIds } = useWishlist();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '/shop?category=handbag', label: 'Handbags' },
    { href: '/shop?category=tote', label: 'Totes' },
    { href: '/shop?category=crossbody', label: 'Crossbody' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-charcoal text-white text-center py-2 px-4 text-xs tracking-widest uppercase font-body">
        Free delivery across Saudi Arabia on orders over SAR 500 &nbsp;|&nbsp; Cash on Delivery Available
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white shadow-md border-b border-stone-200'
            : 'bg-white border-b border-stone-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 text-stone-700 hover:text-yellow-600 transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Desktop Nav Left */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.slice(0, 4).map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs font-body font-500 tracking-widest uppercase text-stone-700 hover:text-yellow-600 transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-yellow-600 transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Logo */}
            <Link href="/" className="flex flex-col items-center">
              <span className="font-display text-2xl lg:text-3xl tracking-[0.15em] text-stone-900 leading-none">
                SHUFF N SHEEL
              </span>
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-body font-300 mt-0.5">
                Style That Speaks
              </span>
            </Link>

            {/* Desktop Nav Right */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.slice(4).map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs font-body tracking-widest uppercase text-stone-700 hover:text-yellow-600 transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-yellow-600 transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-1.5 text-stone-700 hover:text-yellow-600 transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <Link
                href="/wishlist"
                className="p-1.5 text-stone-700 hover:text-yellow-600 transition-colors relative"
                aria-label="Wishlist"
              >
                <Heart size={20} />
                {productIds.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-body text-[10px]">
                    {productIds.length}
                  </span>
                )}
              </Link>
              <Link
                href="/cart"
                className="p-1.5 text-stone-700 hover:text-yellow-600 transition-colors relative"
                aria-label="Cart"
              >
                <ShoppingBag size={20} />
                {count > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-body text-[10px]">
                    {count}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="border-t border-stone-100 bg-white px-4 py-3 animate-fadeIn">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`;
                }
              }}
              className="max-w-xl mx-auto flex"
            >
              <input
                autoFocus
                type="text"
                placeholder="Search for bags..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="flex-1 border border-stone-200 px-4 py-2 text-sm font-body text-stone-800 outline-none focus:border-yellow-500"
              />
              <button type="submit" className="btn-gold px-6 py-2 text-xs">
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-stone-100 bg-white animate-fadeIn">
            <nav className="flex flex-col px-4 py-4 space-y-1">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-xs font-body tracking-widest uppercase text-stone-700 hover:text-yellow-600 border-b border-stone-50 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="https://wa.me/966592821507"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 py-3 text-xs font-body tracking-widest uppercase text-green-700 hover:text-green-600 transition-colors"
              >
                <Phone size={14} /> WhatsApp
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
