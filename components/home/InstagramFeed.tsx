import { Instagram } from 'lucide-react';

const posts = [
  'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
  'https://images.pexels.com/photos/2081199/pexels-photo-2081199.jpeg',
  'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
  'https://images.pexels.com/photos/2081199/pexels-photo-2081199.jpeg',
  'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
  'https://images.pexels.com/photos/2081199/pexels-photo-2081199.jpeg',
];

export default function InstagramFeed() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-stone-900 hover:text-gold transition-colors"
          >
            <Instagram size={20} />
            <span className="font-body text-sm tracking-widest uppercase">@shuffnsheel</span>
          </a>
          <h2 className="font-display text-3xl lg:text-4xl text-stone-900 mt-2">Follow Our World</h2>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {posts.map((src, i) => (
            <a key={i} href="#" className="group relative aspect-square overflow-hidden block">
              <img
                src={src}
                alt={`Instagram post ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                <Instagram size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
