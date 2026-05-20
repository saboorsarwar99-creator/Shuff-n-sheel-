import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative h-[85vh] min-h-[600px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg"
          alt="Luxury bags"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl animate-fadeInUp">
            <p className="text-gold text-xs font-body tracking-[0.4em] uppercase mb-4">
              Makkah, Saudi Arabia
            </p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.1] mb-4">
              SHUFF N SHEEL
            </h1>
            <p className="font-display text-2xl sm:text-3xl text-gold italic mb-6">
              Style That Speaks
            </p>
            <p className="font-body text-sm text-stone-300 leading-relaxed mb-8 max-w-md">
              Discover our curated collection of luxury bags — crafted for the modern Saudi woman who lives beautifully and boldly.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/shop" className="btn-gold">
                Shop Collection
              </Link>
              <Link href="/shop?filter=new" className="btn-outline-gold border-white text-white hover:bg-white hover:text-stone-900">
                New Arrivals
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
        <span className="text-[10px] font-body tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-white/30 relative overflow-hidden">
          <div className="absolute top-0 w-full bg-gold animate-[slideDown_1.5s_ease-in-out_infinite]" style={{height:'50%'}} />
        </div>
      </div>
    </section>
  );
}
