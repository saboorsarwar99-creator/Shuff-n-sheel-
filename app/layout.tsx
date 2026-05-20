import './globals.css';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';

export const metadata: Metadata = {
  title: 'SHUFF N SHEEL | حقائب فاخرة في السعودية',
  description: 'متجر شاف ن شيل - حقائب فاخرة وأنيقة في المملكة العربية السعودية. Style That Speaks.',
  keywords: 'حقائب, حقائب فاخرة, شاف ن شيل, السعودية, bags saudi arabia',
  openGraph: {
    title: 'SHUFF N SHEEL | حقائب فاخرة',
    description: 'Style That Speaks - Premium bags for Saudi women',
    images: [{ url: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <WishlistProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <WhatsAppButton />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
