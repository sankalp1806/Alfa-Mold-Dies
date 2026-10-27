'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp, X, Bell, CheckCircle } from 'lucide-react';
import { useCart } from './CartContext';

export default function FloatingWidgets() {
  const { toastMessage, showToast } = useCart();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showPriceDropPrompt, setShowPriceDropPrompt] = useState(true);

  // Monitor scroll for back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAllowNotifications = () => {
    setShowPriceDropPrompt(false);
    showToast('✓ Notifications enabled for price drops and flash sales!');
  };

  return (
    <>
      {/* 1. Price Drop Notification Prompt (Bottom Left) */}
      {showPriceDropPrompt && (
        <div className="fixed bottom-5 left-4 z-40 max-w-sm bg-white rounded-xl shadow-2xl border border-neutral-200 p-4 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4">
          <button
            type="button"
            onClick={() => setShowPriceDropPrompt(false)}
            className="absolute top-2.5 right-2.5 text-neutral-400 hover:text-neutral-700 p-1"
            aria-label="Dismiss prompt"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0 text-[#FBB03B]">
              <Bell className="w-5 h-5 text-amber-800" />
            </div>
            <div className="flex-1 pr-4">
              <h4 className="text-xs font-bold text-neutral-900 leading-snug">
                Never miss a sale or Price Drop 🛍️
              </h4>
              <p className="text-[11px] text-neutral-500 mt-1 leading-relaxed">
                Click Allow to get instant alerts on new carbide cutters and exclusive bulk discounts.
              </p>
              <div className="flex items-center gap-2 mt-3">
                <button
                  type="button"
                  onClick={() => setShowPriceDropPrompt(false)}
                  className="text-[11px] font-medium text-neutral-500 hover:text-neutral-800 px-2 py-1"
                >
                  No thanks
                </button>
                <button
                  type="button"
                  onClick={handleAllowNotifications}
                  className="bg-[#2A2B2A] hover:bg-black text-white text-[11px] font-bold px-3 py-1.5 rounded-md shadow-xs transition-colors"
                >
                  Allow Alerts
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Floating Action Controls (Bottom Right) */}
      <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3">
        {/* Scroll To Top Button */}
        {showScrollTop && (
          <button
            type="button"
            onClick={scrollToTop}
            className="w-10 h-10 bg-white hover:bg-neutral-100 text-neutral-800 border border-neutral-300 rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-105"
            aria-label="Scroll to top"
            title="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* WhatsApp Floating Chat Button */}
        <div className="relative group flex items-center">
          {/* Tooltip */}
          <div className="absolute right-14 bg-neutral-900 text-white text-[11px] font-medium px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            Need help? Chat with engineering
          </div>

          <a
            href="https://wa.me/919654592803?text=Hello%20MK%20Tooling,%20I%20have%20an%20inquiry%20about%20Carbide%20Cutters%20and%20Mold%20Tooling"
            target="_blank"
            rel="noreferrer"
            className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
          >
            <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
            </svg>
          </a>
        </div>
      </div>

      {/* 3. Global Toast Notification (Top Center / Bottom Center) */}
      {toastMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#2A2B2A] text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2 border border-neutral-700 animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="w-4 h-4 text-[#FBB03B]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
