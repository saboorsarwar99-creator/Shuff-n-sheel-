import Link from 'next/link';

const categories = [
  {
    name: 'Handbags',
    href: '/shop?category=handbag',
    image: 'https://images.pexels.com/photos/2081199/pexels-photo-2081199.jpeg',
    count: '8 styles',
  },
  {
    name: 'Tote Bags',
    href: '/shop?category=tote',
    image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
    count: '5 styles',
  },
  {
    name: 'Shoulder Bags',
    href: '/shop?category=shoulder',
    image: 'https://images.pexels.com/photos/2081199/pexels-photo-2081199.jpeg',
    count: '4 styles',
  },
  {
    name: 'Crossbody',
    href: '/shop?category=crossbody',
    image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
    count: '4 styles',
  },
];

export default function FeaturedCategories() {
  return (
    <section className="py-16 lg:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-gold text-xs font-body tracking-[0.3em] uppercase mb-3">Explore</p>
          <h2 className="font-display text-4xl lg:text-5xl text-stone-900 mb-4">Shop by Category</h2>
          <div className="divider-gold" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map(cat => (
            <Link key={cat.name} href={cat.href} className="group relative overflow-hidden aspect-[3/4] block">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                <h3 className="font-display text-xl text-white mb-0.5">{cat.name}</h3>
                <p className="text-gold text-xs font-body tracking-wider">{cat.count}</p>
              </div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold transition-all duration-300" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
