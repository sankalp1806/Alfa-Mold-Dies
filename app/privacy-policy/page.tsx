import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Shield, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy - MK Tooling | Customer Data Protection',
  description: 'Read the MK Tooling Privacy Policy. We are committed to protecting your personal data, order details, and B2B payment transactions with strict industry standards.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen py-12 sm:py-18">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center text-sm text-neutral-500 font-normal">
            <li>
              <Link href="/" className="hover:text-black transition-colors">Home</Link>
            </li>
            <li className="mx-2 text-neutral-400">›</li>
            <li className="text-neutral-800 font-medium">Privacy Policy</li>
          </ol>
        </nav>

        {/* Header Hero */}
        <div className="bg-white rounded-2xl p-7 sm:p-12 border border-neutral-200/80 shadow-xs mb-9">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-12 h-12 rounded-xl bg-neutral-900 text-amber-400 flex items-center justify-center">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-[#FF580D]">MK Tooling Legal</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">Privacy Policy</h1>
            </div>
          </div>
          <p className="text-base text-neutral-600 leading-relaxed">
            Effective Date: October 2026. At <strong>MK Tooling</strong>, we respect your privacy and are committed to safeguarding your personal data, business contact details, and transaction records in compliance with Indian Information Technology laws and global standards.
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-2xl p-7 sm:p-11 border border-neutral-200/80 shadow-xs space-y-8 text-neutral-700 text-base leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2.5">
              <Eye className="w-5 h-5 text-amber-600" />
              1. Information We Collect
            </h2>
            <p>
              When you browse our catalog, make an order via WhatsApp or checkout, or register an account, we may collect:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-neutral-600">
              <li><strong>Contact Information:</strong> Name, phone/WhatsApp number, delivery address, city, state, pin code, and email address.</li>
              <li><strong>Business Credentials:</strong> Company/workshop name, GSTIN number (for 18% input credit tax invoices), and billing details.</li>
              <li><strong>Technical Data:</strong> Device browser type, operating system, and anonymous analytics to improve catalog search and navigation.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2.5">
              <Lock className="w-5 h-5 text-emerald-600" />
              2. How We Use Your Data
            </h2>
            <p>We process your data exclusively to:</p>
            <ul className="list-disc pl-5 space-y-2 text-neutral-600">
              <li>Process and fulfill your solid carbide cutter orders.</li>
              <li>Generate official GST-compliant tax invoices with valid HSN codes.</li>
              <li>Coordinate courier tracking with Blue Dart, Delhivery, DTDC, and Speed Post.</li>
              <li>Provide direct engineering advice, cutter selection recommendations, and order status updates via WhatsApp and phone.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-blue-600" />
              3. Data Security & Non-Disclosure
            </h2>
            <p>
              We enforce strict confidentiality. <strong>MK Tooling will never sell, rent, or trade your contact or business information to third-party marketing brokers.</strong> Your order details and drawing specifications are handled under non-disclosure obligations for precision manufacturing.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-purple-600" />
              4. Cookies & Preferences
            </h2>
            <p>
              We use local storage strictly for your active cart items, wishlist, and theme preferences so you can browse seamlessly without interruption. You can clear your browser storage at any time.
            </p>
          </section>

          <section className="pt-5 border-t border-neutral-100">
            <h3 className="font-bold text-neutral-900 text-base mb-1.5">Contact Our Privacy Officer</h3>
            <p className="text-sm text-neutral-500">
              If you have any questions or wish to delete your customer data, contact us at <a href="mailto:privacy@mktooling.com" className="text-neutral-900 font-semibold underline">privacy@mktooling.com</a> or call our customer desk at <strong className="text-neutral-900">+91 9654592803</strong>.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
