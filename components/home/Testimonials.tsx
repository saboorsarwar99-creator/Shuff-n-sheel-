import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Nora Al-Rashidi',
    location: 'Riyadh',
    rating: 5,
    text: 'Absolutely stunning quality! My Quilted Chain bag is exactly as described — the leather feels so premium and the gold hardware is just gorgeous.',
    bag: 'Quilted Chain Mini Bag',
  },
  {
    name: 'Sara Al-Ghamdi',
    location: 'Jeddah',
    rating: 5,
    text: 'I ordered the Luxe Leather Tote and it arrived beautifully packaged. The customer service was excellent and delivery was so fast. Highly recommend!',
    bag: 'Luxe Leather Tote',
  },
  {
    name: 'Lama Al-Harbi',
    location: 'Makkah',
    rating: 5,
    text: 'شاف ن شيل متجر رائع! الحقيبة أجمل من الصور، الجودة ممتازة وسيأتي التوصيل سريع. سأطلب مجدداً بالتأكيد.',
    bag: 'Signature Logo Shoulder Bag',
  },
  {
    name: 'Hessa Al-Dawsari',
    location: 'Dammam',
    rating: 5,
    text: 'The Executive Handbag is my go-to for meetings. Professional, elegant, and holds everything I need. Worth every riyal!',
    bag: 'Executive Handbag',
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-gold text-xs font-body tracking-[0.3em] uppercase mb-3">Reviews</p>
          <h2 className="font-display text-4xl lg:text-5xl text-stone-900 mb-4">What Our Customers Say</h2>
          <div className="divider-gold" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-6 flex flex-col gap-4 hover:shadow-lg transition-shadow duration-300">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={14} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-sm font-body text-stone-600 leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="border-t border-stone-100 pt-4">
                <p className="font-body font-500 text-sm text-stone-900">{t.name}</p>
                <p className="text-xs font-body text-stone-400">{t.location}</p>
                <p className="text-xs font-body text-gold mt-1">{t.bag}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
