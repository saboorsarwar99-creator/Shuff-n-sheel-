'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-stone-300">
      {/* Newsletter */}
      <div className="border-b border-stone-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl text-white mb-1">Join Our World</h3>
            <p className="text-sm text-stone-400 font-body">Subscribe for exclusive offers and new arrivals.</p>
          </div>
          <form className="flex w-full md:w-auto gap-0" onSubmit={e => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 md:w-72 px-4 py-3 bg-stone-800 border border-stone-600 text-white text-sm font-body placeholder-stone-500 outline-none focus:border-yellow-500"
            />
            <button type="submit" className="btn-gold px-6 py-3 whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h2 className="font-display text-2xl text-white tracking-widest mb-3">SHUFF N SHEEL</h2>
            <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-4">Style That Speaks</p>
            <p className="text-sm text-stone-400 font-body leading-relaxed mb-6">
              A luxury bag brand based in Makkah, Saudi Arabia. Curating the finest bags for the modern Saudi woman.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-9 h-9 bg-stone-700 hover:bg-gold flex items-center justify-center transition-colors rounded-sm">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 bg-stone-700 hover:bg-gold flex items-center justify-center transition-colors rounded-sm">
                <Twitter size={16} />
              </a>
              <a href="#" className="w-9 h-9 bg-stone-700 hover:bg-gold flex items-center justify-center transition-colors rounded-sm">
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase font-body mb-5">Shop</h4>
            <ul className="space-y-3">
              {[
                { href: '/shop', label: 'All Bags' },
                { href: '/shop?category=handbag', label: 'Handbags' },
                { href: '/shop?category=tote', label: 'Tote Bags' },
                { href: '/shop?category=shoulder', label: 'Shoulder Bags' },
                { href: '/shop?category=crossbody', label: 'Crossbody Bags' },
                { href: '/shop?filter=sale', label: 'Sale' },
                { href: '/shop?filter=new', label: 'New Arrivals' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-stone-400 hover:text-gold transition-colors font-body">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase font-body mb-5">Help</h4>
            <ul className="space-y-3">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact Us' },
                { href: '/shipping', label: 'Shipping Policy' },
                { href: '/returns', label: 'Returns & Exchanges' },
                { href: '/faq', label: 'FAQ' },
                { href: '/track', label: 'Track My Order' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-stone-400 hover:text-gold transition-colors font-body">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase font-body mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-stone-400 font-body">
                <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
                <span>Makkah, Saudi Arabia</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-stone-400 font-body">
                <Phone size={16} className="text-gold shrink-0 mt-0.5" />
                <a href="tel:+966592821507" className="hover:text-gold transition-colors">+966 59 282 1507</a>
              </li>
              <li className="flex items-start gap-3 text-sm text-stone-400 font-body">
                <Mail size={16} className="text-gold shrink-0 mt-0.5" />
                <a href="mailto:hello@shuffnsheel.com" className="hover:text-gold transition-colors">hello@shuffnsheel.com</a>
              </li>
            </ul>
            <a
              href="https://wa.me/966592821507"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white text-xs font-body tracking-widest uppercase transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stone-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-stone-500 font-body">
            &copy; {new Date().getFullYear()} SHUFF N SHEEL. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-stone-500">
            <span className="text-xs font-body">We accept:</span>
            <span className="text-xs font-body bg-stone-700 px-2 py-1 rounded">Visa</span>
            <span className="text-xs font-body bg-stone-700 px-2 py-1 rounded">Mastercard</span>
            <span className="text-xs font-body bg-stone-700 px-2 py-1 rounded">Mada</span>
            <span className="text-xs font-body bg-stone-700 px-2 py-1 rounded">COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
