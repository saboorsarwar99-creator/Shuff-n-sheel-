export default function BrandStory() {
  return (
    <section className="py-16 lg:py-24 bg-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/2081199/pexels-photo-2081199.jpeg"
                alt="Brand story"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold hidden lg:flex items-center justify-center text-center p-4">
              <p className="font-display text-white text-sm leading-snug">Est.<br/>2024</p>
            </div>
          </div>

          <div className="text-white">
            <p className="text-gold text-xs font-body tracking-[0.3em] uppercase mb-4">Our Story</p>
            <h2 className="font-display text-4xl lg:text-5xl mb-6 leading-tight">
              Born in Makkah,<br />Made for You
            </h2>
            <div className="w-12 h-px bg-gold mb-6" />
            <p className="font-body text-stone-300 text-sm leading-relaxed mb-4">
              SHUFF N SHEEL was born from a passion for luxury and a deep understanding of the modern Saudi woman. We believe that every bag tells a story — and yours deserves to be extraordinary.
            </p>
            <p className="font-body text-stone-300 text-sm leading-relaxed mb-8">
              Each piece in our collection is carefully curated to balance timeless elegance with contemporary style, ensuring you always step out with confidence.
            </p>
            <div className="grid grid-cols-3 gap-6 mb-8 border-t border-stone-700 pt-8">
              {[
                { number: '21+', label: 'Curated Styles' },
                { number: '500+', label: 'Happy Customers' },
                { number: '100%', label: 'Saudi Delivery' },
              ].map(stat => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-3xl text-gold mb-1">{stat.number}</p>
                  <p className="text-xs font-body text-stone-400 tracking-wide">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
