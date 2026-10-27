import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/components/CartContext';
import { AuthProvider } from '@/components/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import ChooseOptionsModal from '@/components/ChooseOptionsModal';
import FloatingWidgets from '@/components/FloatingWidgets';
import FilterSidebar from '@/components/FilterSidebar';
import AuthModal from '@/components/AuthModal';

export const metadata: Metadata = {
  title: 'Carbide Cutters & Precision Tooling - MK Tooling | High-Speed Milling',
  description:
    'MK Tooling manufactures high-speed precision carbide cutters, endmills, ballnoses, plastic injection molds, and die-casting tooling in New Delhi, India. 18% GST invoice credit available. Order now.',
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
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased selection:bg-[#FBB03B] selection:text-neutral-900">
        <AuthProvider>
          <CartProvider>
            {/* Header */}
            <Header />

            {/* Main Content */}
            <main className="flex-1">{children}</main>

            {/* Global Interactive Overlays, Drawers & Modals */}
            <CartDrawer />
            <ChooseOptionsModal />
            <FilterSidebar isMobileDrawer={true} />
            <AuthModal />
            <FloatingWidgets />

            {/* Footer */}
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
