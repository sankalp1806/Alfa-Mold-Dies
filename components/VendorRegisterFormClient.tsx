'use client';

import React, { useState } from 'react';
import { CheckCircle2, MessageSquare, Send } from 'lucide-react';
import { MK_COMPANY } from '@/lib/mk-tooling-data';

const VENDOR_CATEGORIES = [
  'Solid Carbide Endmills (45–65 HRC)',
  'Ballnose & Tapered Cutters',
  'Carbide Inserts & Indexable Tooling',
  'Tool Holders, ER Collets & Chucks',
  'Thread Mills, Chamfer & Micro Tools',
  'PVD Coating & Precision Grinding Services',
];

export default function VendorRegisterFormClient() {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [designation, setDesignation] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [gstin, setGstin] = useState('');
  const [cityState, setCityState] = useState('');
  const [yearsActive, setYearsActive] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'Solid Carbide Endmills (45–65 HRC)',
  ]);
  const [catalogUrl, setCatalogUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [applicationRef, setApplicationRef] = useState<string | null>(null);

  const whatsappDigits = MK_COMPANY.phonePrimary.replace(/\D/g, '');

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!companyName.trim() || !contactName.trim() || !phone.trim() || !email.trim() || !gstin.trim()) {
      setError('Please complete all required business, GSTIN, and contact fields.');
      return;
    }

    if (selectedCategories.length === 0) {
      setError('Please select at least one tooling or service category you supply.');
      return;
    }

    const ref = `MKT-VND-${Math.floor(100000 + Math.random() * 900000)}`;
    setApplicationRef(ref);
  };

  const buildWhatsAppUrl = () => {
    const summary = [
      `Vendor Registration Request (${applicationRef || 'NEW'})`,
      `Company: ${companyName.trim()}`,
      `Contact: ${contactName.trim()}${designation ? ` (${designation.trim()})` : ''}`,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim()}`,
      `GSTIN: ${gstin.trim().toUpperCase()}`,
      cityState.trim() ? `Location: ${cityState.trim()}` : '',
      `Categories: ${selectedCategories.join(', ')}`,
      catalogUrl.trim() ? `Catalog/Website: ${catalogUrl.trim()}` : '',
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ].filter(Boolean);
    return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(summary.join('\n'))}`;
  };

  if (applicationRef) {
    return (
      <div className="bg-white rounded-2xl p-7 sm:p-10 border border-emerald-200 shadow-[0_2px_14px_rgba(0,0,0,0.03)] space-y-5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-700">
              Application Submitted · {applicationRef}
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#111111]">
              Vendor Profile Received for {companyName}
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Our procurement and quality assurance team will review your GSTIN credentials and product portfolio within 2–3 business days. You may also share your digital price list or PDF catalog directly via WhatsApp or email at{' '}
              <a href={`mailto:${MK_COMPANY.email}`} className="font-semibold underline text-[#111111]">
                {MK_COMPANY.email}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="apple-press inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold px-5 py-3 rounded-xl transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Share Catalog on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setApplicationRef(null);
              setCompanyName('');
              setContactName('');
              setDesignation('');
              setPhone('');
              setEmail('');
              setGstin('');
              setCityState('');
              setYearsActive('');
              setCatalogUrl('');
              setNotes('');
            }}
            className="apple-press inline-flex items-center gap-2 bg-[#f4f4f4] hover:bg-neutral-200 text-[#111111] text-sm font-bold px-5 py-3 rounded-xl transition-colors cursor-pointer"
          >
            Register Another Entity
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-6 sm:p-10 border border-black/[0.08] shadow-[0_2px_14px_rgba(0,0,0,0.03)] space-y-6"
      noValidate
    >
      <div className="space-y-1.5">
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#111111]">
          Supplier &amp; Manufacturer Registration Form
        </h2>
        <p className="text-sm text-neutral-600">
          Complete the vendor onboarding details below. All partners must hold an active GSTIN and provide batch-level dimensional quality assurance.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-700"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="vendor-company" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
            Registered Business / Firm Name *
          </label>
          <input
            id="vendor-company"
            type="text"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g. Apex Precision Carbides Pvt. Ltd."
            className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="vendor-gstin" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
            15-Digit GSTIN *
          </label>
          <input
            id="vendor-gstin"
            type="text"
            required
            maxLength={15}
            value={gstin}
            onChange={(e) => setGstin(e.target.value.toUpperCase())}
            placeholder="e.g. 09AARFA4712C1ZM"
            className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] uppercase focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="vendor-contact" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
            Authorized Contact Name *
          </label>
          <input
            id="vendor-contact"
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Full name"
            className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="vendor-designation" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
            Designation / Role
          </label>
          <input
            id="vendor-designation"
            type="text"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            placeholder="e.g. Director / Sales Head"
            className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="vendor-phone" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
            Phone / WhatsApp *
          </label>
          <input
            id="vendor-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="vendor-email" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
            Official Business Email *
          </label>
          <input
            id="vendor-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="sales@yourcompany.com"
            className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="vendor-location" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
            City &amp; State
          </label>
          <input
            id="vendor-location"
            type="text"
            value={cityState}
            onChange={(e) => setCityState(e.target.value)}
            placeholder="e.g. Pune, Maharashtra"
            className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="vendor-years" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
            Years in Manufacturing / Trade
          </label>
          <input
            id="vendor-years"
            type="text"
            value={yearsActive}
            onChange={(e) => setYearsActive(e.target.value)}
            placeholder="e.g. 8 Years"
            className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Product Categories */}
      <div className="space-y-2.5">
        <span className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
          Product / Service Categories Supplied *
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {VENDOR_CATEGORIES.map((cat) => {
            const active = selectedCategories.includes(cat);
            return (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategory(cat)}
                className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                  active
                    ? 'bg-[#111111] text-[#ffd20a] border-[#111111] font-semibold'
                    : 'bg-[#f4f4f4] text-neutral-700 border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <span>{cat}</span>
                <span className="text-xs font-bold">{active ? '✓' : '+'}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="vendor-catalog" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
          Website or Product Catalog Link (Optional)
        </label>
        <input
          id="vendor-catalog"
          type="url"
          value={catalogUrl}
          onChange={(e) => setCatalogUrl(e.target.value)}
          placeholder="https://yourcompany.com/catalog.pdf"
          className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="vendor-notes" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
          Brands, Certifications &amp; Monthly Supply Capacity
        </label>
        <textarea
          id="vendor-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Share ISO certifications, carbide substrate grades, MOQ, and dispatch lead times..."
          className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors resize-y"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <p className="text-xs text-neutral-500">
          Submissions are reviewed by our procurement desk under our Legal Notice and Privacy Policy.
        </p>

        <button
          type="submit"
          className="apple-press inline-flex items-center justify-center gap-2 bg-[#ffd20a] hover:bg-[#e8bf0a] text-[#111111] text-sm font-bold px-7 py-3.5 rounded-xl shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4" />
          <span>Submit Vendor Application</span>
        </button>
      </div>
    </form>
  );
}
