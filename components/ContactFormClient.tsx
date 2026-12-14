'use client';

import React, { useState } from 'react';
import { CheckCircle2, MessageSquare, Send } from 'lucide-react';
import { MK_COMPANY } from '@/lib/mk-tooling-data';

const INQUIRY_TOPICS = [
  'Product Selection & Speed/Feed Advice',
  'Bulk / Wholesale Quotation',
  'Custom Profile Grinding RFQ',
  'Order Tracking & GST Invoice Support',
  'Returns & Replacement Assistance',
];

export default function ContactFormClient() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const whatsappDigits = MK_COMPANY.phonePrimary.replace(/\D/g, '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please enter your name, phone/WhatsApp number, and inquiry details.');
      return;
    }

    const refId = `MKT-INQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hello ${MK_COMPANY.name},`,
      `Name: ${name.trim() || 'N/A'}`,
      company.trim() ? `Company: ${company.trim()}` : '',
      phone.trim() ? `Phone: ${phone.trim()}` : '',
      email.trim() ? `Email: ${email.trim()}` : '',
      `Topic: ${topic}`,
      `Message: ${message.trim()}`,
    ].filter(Boolean);
    return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  if (submittedRef) {
    return (
      <div className="bg-white rounded-2xl p-7 sm:p-10 border border-emerald-200 shadow-[0_2px_14px_rgba(0,0,0,0.03)] space-y-5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-700">
              Inquiry Logged · {submittedRef}
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#111111]">
              Thank you, {name}. Our engineering desk has received your request.
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Expect a response during business hours ({MK_COMPANY.hours}). For urgent CNC machine breakdown or same-day dispatch inquiries, send this directly on WhatsApp below.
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
            <span>Forward Inquiry to WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setName('');
              setCompany('');
              setPhone('');
              setEmail('');
              setMessage('');
            }}
            className="apple-press inline-flex items-center gap-2 bg-[#f4f4f4] hover:bg-neutral-200 text-[#111111] text-sm font-bold px-5 py-3 rounded-xl transition-colors cursor-pointer"
          >
            Submit Another Inquiry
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
          Send an Engineering or Sales Inquiry
        </h2>
        <p className="text-sm text-neutral-600">
          Share cutter sizes, material hardness (HRC), or bulk quantities and our tooling specialists will reply with pricing and cutting parameters.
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
          <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rajesh Sharma"
            className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-company" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
            Company / Workshop Name
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Precision VMC Works Pvt. Ltd."
            className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
            Phone / WhatsApp Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
            Business Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="procurement@company.com"
            className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-topic" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
          Inquiry Category
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors"
        >
          {INQUIRY_TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
          Requirements / Specifications *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Specify cutter diameter, flute count, overall length (50/75/100/150mm), workpiece material, or order ID..."
          className="w-full px-4 py-3 bg-[#f4f4f4] focus:bg-white border border-neutral-200 focus:border-[#111111] rounded-xl text-sm font-medium text-[#111111] focus:outline-none transition-colors resize-y"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <p className="text-xs text-neutral-500">
          Protected under our Privacy Policy. CAD drawings &amp; RFQs are kept strictly confidential.
        </p>

        <button
          type="submit"
          className="apple-press inline-flex items-center justify-center gap-2 bg-[#ffd20a] hover:bg-[#e8bf0a] text-[#111111] text-sm font-bold px-7 py-3.5 rounded-xl shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4" />
          <span>Submit Inquiry</span>
        </button>
      </div>
    </form>
  );
}
