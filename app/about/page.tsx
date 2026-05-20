import Link from 'next/link';
import { Heart, Award, Truck, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src="https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg"
          alt="About SHUFF N SHEEL"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-gold text-xs font-body tracking-[0.4em] uppercase mb-3">Our Story</p>
            <h1 className="font-display text-5xl lg:text-6xl text-white">About Us</h1>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-gold text-xs font-body tracking-[0.3em] uppercase mb-4">Born in Makkah</p>
              <h2 className="font-display text-4xl lg:text-5xl text-stone-900 mb-6 leading-tight">
                Where Luxury Meets<br />Arabian Soul
              </h2>
              <div className="w-12 h-px bg-gold mb-6" />
              <p className="text-stone-600 font-body text-sm leading-relaxed mb-4">
                SHUFF N SHEEL was founded with a single vision: to bring the world&apos;s most beautiful bags to the women of Saudi Arabia. We believe that a bag is not just an accessory — it is an expression of who you are.
              </p>
              <p className="text-stone-600 font-body text-sm leading-relaxed mb-4">
                Our name, &quot;Shuff n Sheel&quot; (شاف ن شيل), captures the spirit of discovery and style — &quot;see it, take it&quot; — because when you find the right bag, you simply know.
              </p>
              <p className="text-stone-600 font-body text-sm leading-relaxed mb-8">
                From the holy city of Makkah, we curate premium bags that blend timeless elegance with contemporary Saudi style, ensuring every woman steps out with confidence and grace.
              </p>
              <Link href="/shop" className="btn-gold">Explore the Collection</Link>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/2081199/pexels-photo-2081199.jpeg"
                  alt="Luxury bags"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-gold p-6 hidden lg:block">
                <p className="font-display text-3xl text-white">500+</p>
                <p className="text-white/80 text-xs font-body tracking-wider mt-1">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold text-xs font-body tracking-[0.3em] uppercase mb-3">Our Values</p>
            <h2 className="font-display text-4xl text-stone-900">What Drives Us</h2>
            <div className="divider-gold mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { Icon: Award, title: 'Quality First', desc: 'Every bag is carefully selected for its craftsmanship, materials, and longevity.' },
              { Icon: Heart, title: 'Customer Love', desc: 'We are devoted to making every shopping experience delightful and personal.' },
              { Icon: Truck, title: 'Saudi-Wide Delivery', desc: 'Fast, reliable delivery to every city and town across the Kingdom.' },
              { Icon: Users, title: 'Community', desc: 'Building a community of Saudi women who celebrate style and self-expression.' },
            ].map(({ Icon, title, desc }) => (
              <div key={title} className="bg-white p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-cream flex items-center justify-center mx-auto mb-5">
                  <Icon size={24} className="text-gold" />
                </div>
                <h3 className="font-display text-xl text-stone-900 mb-3">{title}</h3>
                <p className="text-sm font-body text-stone-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '21+', label: 'Curated Bag Styles' },
              { number: '500+', label: 'Orders Delivered' },
              { number: '14', label: 'Saudi Regions Covered' },
              { number: '5★', label: 'Average Rating' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-4xl lg:text-5xl text-gold mb-2">{stat.number}</p>
                <p className="text-stone-400 text-xs font-body tracking-wider uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto text-center px-4">
          <h2 className="font-display text-4xl text-stone-900 mb-4">Ready to Find Your Perfect Bag?</h2>
          <p className="text-stone-500 font-body text-sm mb-8">
            Browse our collection of 21 premium bags, crafted for the modern Saudi woman.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="btn-gold">Shop Now</Link>
            <Link href="/contact" className="btn-outline-gold">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
