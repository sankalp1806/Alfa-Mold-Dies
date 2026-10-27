'use client';

import React, { useState, useEffect } from 'react';
import { X, Lock, User as UserIcon, Mail, Phone, Building2, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from './AuthContext';
import { useCart } from './CartContext';

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, authModalMode, setAuthModalMode, login, signup } = useAuth();
  const { showToast } = useCart();

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup form state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupCompany, setSignupCompany] = useState('');
  const [signupGstin, setSignupGstin] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const [isLoading, setIsLoading] = useState(false);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAuthModal();
    };
    if (isAuthModalOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isAuthModalOpen, closeAuthModal]);

  if (!isAuthModalOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier.trim()) {
      showToast('Please enter your email or mobile number');
      return;
    }
    setIsLoading(true);
    await login(loginIdentifier, loginPassword);
    setIsLoading(false);
    showToast('✓ Welcome back! Continuing your purchase...');
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupName.trim() || !signupPhone.trim()) {
      showToast('Please provide your name and phone number');
      return;
    }
    setIsLoading(true);
    await signup({
      name: signupName,
      email: signupEmail || `${signupPhone}@mktooling.com`,
      phone: signupPhone,
      companyName: signupCompany,
      gstin: signupGstin,
      password: signupPassword,
    });
    setIsLoading(false);
    showToast('✓ Account created! Proceeding to checkout...');
  };

  const handleQuickGuestLogin = async () => {
    setIsLoading(true);
    await login('Customer', 'guest');
    setIsLoading(false);
    showToast('✓ Signed in as Verified Guest! Continuing your purchase...');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity"
        onClick={closeAuthModal}
      />

      <div className="min-h-full flex items-center justify-center p-4 text-center sm:p-6">
        <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl text-left overflow-hidden transform transition-all border border-neutral-200">
          {/* Header Banner */}
          <div className="bg-[#2A2B2A] text-white p-5 relative">
            <button
              type="button"
              onClick={closeAuthModal}
              className="absolute top-4 right-4 p-1.5 text-neutral-400 hover:text-white rounded-full hover:bg-neutral-800 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-6 h-6 rounded bg-[#FBB03B] text-black font-black text-xs flex items-center justify-center">
                MK
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#FBB03B]">
                MK Tooling
              </span>
            </div>
            <h3 className="text-lg font-bold text-white">
              {authModalMode === 'login' ? 'Sign in to Complete Order' : 'Create Customer Account'}
            </h3>
            <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
              You only need an account to confirm your delivery address and receive GST invoices.
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex border-b border-neutral-200 bg-neutral-50 text-xs font-bold">
            <button
              type="button"
              onClick={() => setAuthModalMode('login')}
              className={`flex-1 py-3 text-center transition-colors border-b-2 ${
                authModalMode === 'login'
                  ? 'border-neutral-900 bg-white text-neutral-900'
                  : 'border-transparent text-neutral-500 hover:text-neutral-800'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthModalMode('signup')}
              className={`flex-1 py-3 text-center transition-colors border-b-2 ${
                authModalMode === 'signup'
                  ? 'border-neutral-900 bg-white text-neutral-900'
                  : 'border-transparent text-neutral-500 hover:text-neutral-800'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 space-y-4">
            {authModalMode === 'login' ? (
              /* LOGIN FORM */
              <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Email or Mobile Number
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={loginIdentifier}
                      onChange={(e) => setLoginIdentifier(e.target.value)}
                      placeholder="e.g. 9654592803 or engineer@company.com"
                      className="w-full pl-9 pr-3 py-2.5 border border-neutral-300 rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-neutral-900"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-neutral-700">Password</label>
                    <button
                      type="button"
                      onClick={() => showToast('Enter your mobile number to receive OTP')}
                      className="text-[11px] text-[#FF580D] hover:underline"
                    >
                      Forgot?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password (optional for quick login)"
                      className="w-full pl-9 pr-3 py-2.5 border border-neutral-300 rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-neutral-900"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#2A2B2A] hover:bg-black text-white text-xs font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <span>{isLoading ? 'Verifying...' : 'Sign In & Proceed to Purchase'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Instant Guest Checkout */}
                <div className="pt-2 text-center">
                  <div className="relative flex py-2 items-center">
                    <div className="flex-grow border-t border-neutral-200"></div>
                    <span className="flex-shrink mx-3 text-[11px] text-neutral-400 uppercase font-bold">Or</span>
                    <div className="flex-grow border-t border-neutral-200"></div>
                  </div>

                  <button
                    type="button"
                    onClick={handleQuickGuestLogin}
                    className="w-full bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <span>Instant 1-Click Purchase as Guest</span>
                  </button>
                </div>
              </form>
            ) : (
              /* SIGNUP FORM */
              <form onSubmit={handleSignupSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Full Name *</label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full pl-9 pr-3 py-2 border border-neutral-300 rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-neutral-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">Mobile / WhatsApp *</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        value={signupPhone}
                        onChange={(e) => setSignupPhone(e.target.value)}
                        placeholder="9654592803"
                        className="w-full pl-9 pr-3 py-2 border border-neutral-300 rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-neutral-900"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">Email</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full pl-9 pr-3 py-2 border border-neutral-300 rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-neutral-900"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 mb-1">
                      Company / Workshop Name
                    </label>
                    <div className="relative">
                      <Building2 className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={signupCompany}
                        onChange={(e) => setSignupCompany(e.target.value)}
                        placeholder="e.g. MK Precision Works"
                        className="w-full pl-8 pr-2 py-2 border border-neutral-300 rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-neutral-900"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 mb-1">
                      GSTIN (Optional)
                    </label>
                    <input
                      type="text"
                      value={signupGstin}
                      onChange={(e) => setSignupGstin(e.target.value)}
                      placeholder="07AAAAA0000A1Z5"
                      className="w-full px-2.5 py-2 border border-neutral-300 rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-neutral-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Set Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="Create a password"
                      className="w-full pl-9 pr-3 py-2 border border-neutral-300 rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-neutral-900"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#FF580D] hover:bg-[#e04d0b] text-white text-xs font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <span>{isLoading ? 'Registering...' : 'Register & Proceed to Checkout'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Trust badge */}
            <div className="bg-neutral-50 rounded-lg p-2.5 flex items-center gap-2 text-[11px] text-neutral-600 border border-neutral-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Free exploration: You only need to sign in when purchasing items.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
