import type { Metadata } from 'next';
import { DM_Sans } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/components/CartContext';
import { AuthProvider } from '@/components/AuthContext';
import MotionProvider from '@/components/MotionProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import CheckoutModal from '@/components/CheckoutModal';
import FloatingWidgets from '@/components/FloatingWidgets';
import FilterSidebar from '@/components/FilterSidebar';
import AuthModal from '@/components/AuthModal';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MK Tooling | Precision Solid Carbide CNC Cutters & Endmills',
  description:
    'MK Tooling manufactures and supplies high-precision Solid Carbide CNC Cutters, 55 HRC & 65 HRC Endmills, Ballnose Cutters, and 3-Flute Aluminum Cutters in Noida & New Delhi, India. 18% GST invoice credit available.',
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='80' font-size='80'>🔧</text></svg>",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body className="min-h-screen flex flex-col antialiased bg-white text-[#2a2b2a] selection:bg-[#ffd20a] selection:text-black">
        <MotionProvider>
          <AuthProvider>
            <CartProvider>
              {/* Header */}
              <Header />

              {/* Main Content */}
              <main className="flex-1 w-full min-w-0">{children}</main>

              {/* Global Interactive Overlays, Drawers & Modals */}
              <CartDrawer />
              <CheckoutModal />
              <FilterSidebar isMobileDrawer={true} />
              <AuthModal />
              <FloatingWidgets />

              {/* Footer */}
              <Footer />
            </CartProvider>
          </AuthProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
