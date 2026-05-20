'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Instagram, Twitter, Facebook, Clock, CircleCheck as CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-charcoal py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-xs font-body tracking-[0.4em] uppercase mb-3">Get in Touch</p>
          <h1 className="font-display text-5xl lg:text-6xl text-white">Contact Us</h1>
          <p className="text-stone-400 font-body text-sm mt-3">We&apos;d love to hear from you. Our team is here to help.</p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Info */}
            <div>
              <h2 className="font-display text-3xl text-stone-900 mb-8">Reach Out to Us</h2>

              <div className="space-y-6 mb-10">
                {[
                  { Icon: MapPin, title: 'Our Location', detail: 'Makkah, Saudi Arabia', sub: 'Visit us or shop online' },
                  { Icon: Phone, title: 'Phone & WhatsApp', detail: '+966 59 282 1507', sub: 'Available Sun–Thu, 9AM–9PM', href: 'tel:+966592821507' },
                  { Icon: Mail, title: 'Email', detail: 'hello@shuffnsheel.com', sub: 'We reply within 24 hours', href: 'mailto:hello@shuffnsheel.com' },
                  { Icon: Clock, title: 'Business Hours', detail: 'Sunday to Thursday', sub: '9:00 AM — 9:00 PM AST' },
                ].map(({ Icon, title, detail, sub, href }) => (
                  <div key={title} className="flex gap-4">
                    <div className="w-11 h-11 bg-cream flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-gold" />
                    </div>
                    <div>
                      <p className="text-xs font-body tracking-widest uppercase text-stone-500 mb-0.5">{title}</p>
                      {href ? (
                        <a href={href} className="font-body text-sm font-500 text-stone-900 hover:text-gold transition-colors">
                          {detail}
                        </a>
                      ) : (
                        <p className="font-body text-sm font-500 text-stone-900">{detail}</p>
                      )}
                      <p className="text-xs font-body text-stone-400">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-green-50 border border-green-100 p-6 mb-8">
                <h3 className="font-display text-xl text-stone-900 mb-2">Chat on WhatsApp</h3>
                <p className="text-sm font-body text-stone-500 mb-4">
                  Get instant replies, check product availability, and place orders directly on WhatsApp.
                </p>
                <a
                  href="https://wa.me/966592821507"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white text-xs font-body tracking-widest uppercase transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Open WhatsApp
                </a>
              </div>

              {/* Social Links */}
              <div>
                <p className="text-xs font-body tracking-widest uppercase text-stone-600 mb-4">Follow Us</p>
                <div className="flex gap-3">
                  {[
                    { Icon: Instagram, href: '#', label: 'Instagram' },
                    { Icon: Twitter, href: '#', label: 'Twitter' },
                    { Icon: Facebook, href: '#', label: 'Facebook' },
                  ].map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      className="flex items-center gap-2 px-4 py-2.5 border border-stone-200 text-stone-600 hover:border-gold hover:text-gold transition-colors text-xs font-body"
                    >
                      <Icon size={14} />
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full py-20 text-center animate-fadeIn">
                  <CheckCircle size={56} className="text-green-500 mb-5" />
                  <h3 className="font-display text-3xl text-stone-900 mb-3">Message Sent!</h3>
                  <p className="text-stone-500 font-body text-sm max-w-sm">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-display text-3xl text-stone-900 mb-2">Send Us a Message</h2>
                  <p className="text-stone-500 font-body text-sm mb-6">
                    Have a question about a product or order? We&apos;re here to help.
                  </p>

                  {[
                    { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Your full name' },
                    { label: 'Email', name: 'email', type: 'email', placeholder: 'your@email.com' },
                    { label: 'Phone (Optional)', name: 'phone', type: 'tel', placeholder: '+966 5X XXX XXXX' },
                    { label: 'Subject', name: 'subject', type: 'text', placeholder: 'e.g. Order inquiry' },
                  ].map(f => (
                    <div key={f.name}>
                      <label className="block text-xs font-body tracking-widest uppercase text-stone-600 mb-1.5">{f.label}</label>
                      <input
                        type={f.type}
                        required={f.name !== 'phone'}
                        placeholder={f.placeholder}
                        value={(form as Record<string, string>)[f.name]}
                        onChange={e => setForm(p => ({ ...p, [f.name]: e.target.value }))}
                        className="w-full border border-stone-200 px-4 py-3 text-sm font-body text-stone-800 outline-none focus:border-yellow-500"
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-xs font-body tracking-widest uppercase text-stone-600 mb-1.5">Message</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell us how we can help..."
                      value={form.message}
                      onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                      className="w-full border border-stone-200 px-4 py-3 text-sm font-body text-stone-800 outline-none focus:border-yellow-500 resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-gold w-full">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
