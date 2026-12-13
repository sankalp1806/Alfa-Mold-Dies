'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  Lock,
  User as UserIcon,
  Mail,
  Phone,
  Building2,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { SPRING_DEFAULT, SPRING_SNAPPY } from '@/lib/apple-motion';
import { useAuth } from './AuthContext';
import { useCart } from './CartContext';

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, authModalMode, setAuthModalMode, login, signup } =
    useAuth();
  const { showToast } = useCart();

  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupCompany, setSignupCompany] = useState('');
  const [signupGstin, setSignupGstin] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const [isLoading, setIsLoading] = useState(false);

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
    <AnimatePresence>
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
          {/* Dimming Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={closeAuthModal}
          />

          <div className="min-h-full flex items-center justify-center p-4 text-center sm:p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.96, y: 8, filter: 'blur(6px)' }}
              transition={SPRING_DEFAULT}
              className="relative w-full max-w-lg bg-white/95 backdrop-blur-2xl rounded-3xl shadow-[0_28px_80px_rgba(0,0,0,0.24)] text-left overflow-hidden border border-black/[0.08]"
            >
              {/* Header Banner */}
              <div className="bg-[#1d1d1f] text-white p-6 relative">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  transition={SPRING_SNAPPY}
                  onClick={closeAuthModal}
                  className="absolute top-4 right-4 p-1.5 text-neutral-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </motion.button>

                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-7 h-7 rounded-md bg-[#FBB03B] text-black font-black text-sm flex items-center justify-center">
                    MK
                  </span>
                  <span className="text-sm font-bold uppercase tracking-wider text-[#FBB03B]">
                    MK Tooling
                  </span>
                </div>
                <h3 className="type-title text-xl font-bold text-white">
                  {authModalMode === 'login' ? 'Sign in to Complete Order' : 'Create Customer Account'}
                </h3>
                <p className="text-sm text-neutral-300 mt-1.5 leading-relaxed">
                  You only need an account to confirm your delivery address and receive GST invoices.
                </p>
              </div>

              {/* Segmented Mode Switcher */}
              <div className="p-4 pb-0">
                <div className="grid grid-cols-2 p-1 rounded-full bg-[#f5f5f7] border border-black/[0.06] text-sm font-bold">
                  <button
                    type="button"
                    onClick={() => setAuthModalMode('login')}
                    className={`relative py-2.5 rounded-full transition-colors ${
                      authModalMode === 'login' ? 'text-[#1d1d1f]' : 'text-[#6e6e73]'
                    }`}
                  >
                    {authModalMode === 'login' && (
                      <motion.span
                        layoutId="authModePill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 bg-white rounded-full shadow-2xs border border-black/[0.06]"
                      />
                    )}
                    <span className="relative z-10">Sign In</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthModalMode('signup')}
                    className={`relative py-2.5 rounded-full transition-colors ${
                      authModalMode === 'signup' ? 'text-[#1d1d1f]' : 'text-[#6e6e73]'
                    }`}
                  >
                    {authModalMode === 'signup' && (
                      <motion.span
                        layoutId="authModePill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 bg-white rounded-full shadow-2xs border border-black/[0.06]"
                      />
                    )}
                    <span className="relative z-10">Create Account</span>
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-7 space-y-5">
                {authModalMode === 'login' ? (
                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-neutral-700 mb-1.5">
                        Email or Mobile Number
                      </label>
                      <div className="relative">
                        <UserIcon className="w-[18px] h-[18px] text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={loginIdentifier}
                          onChange={(e) => setLoginIdentifier(e.target.value)}
                          placeholder="e.g. 9654592803 or engineer@company.com"
                          className="w-full pl-10 pr-3.5 py-3 border border-black/[0.12] rounded-xl text-sm text-neutral-900 focus:outline-none focus:border-neutral-900"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-sm font-semibold text-neutral-700">Password</label>
                        <button
                          type="button"
                          onClick={() => showToast('Enter your mobile number to receive OTP')}
                          className="text-xs text-[#FF580D] hover:underline"
                        >
                          Forgot?
                        </button>
                      </div>
                      <div className="relative">
                        <Lock className="w-[18px] h-[18px] text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="password"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="Enter your password (optional for quick login)"
                          className="w-full pl-10 pr-3.5 py-3 border border-black/[0.12] rounded-xl text-sm text-neutral-900 focus:outline-none focus:border-neutral-900"
                        />
                      </div>
                    </div>

                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_SNAPPY}
                      disabled={isLoading}
                      className="w-full bg-[#1d1d1f] hover:bg-black text-white text-sm font-bold py-3.5 px-4 rounded-full flex items-center justify-center gap-2 transition-colors shadow-xs"
                    >
                      <span>{isLoading ? 'Verifying...' : 'Sign In & Proceed to Purchase'}</span>
                      <ArrowRight className="w-[18px] h-[18px]" />
                    </motion.button>

                    <div className="pt-2 text-center">
                      <div className="relative flex py-2 items-center">
                        <div className="flex-grow border-t border-black/[0.07]" />
                        <span className="flex-shrink mx-3 text-xs text-neutral-400 uppercase font-bold">
                          Or
                        </span>
                        <div className="flex-grow border-t border-black/[0.07]" />
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        transition={SPRING_SNAPPY}
                        onClick={handleQuickGuestLogin}
                        className="w-full bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 text-sm font-bold py-3 px-4 rounded-full flex items-center justify-center gap-2 transition-colors"
                      >
                        <Sparkles className="w-[18px] h-[18px] text-amber-600" />
                        <span>Instant 1-Click Purchase as Guest</span>
                      </motion.button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleSignupSubmit} className="space-y-3.5">
                    <div>
                      <label className="block text-sm font-semibold text-neutral-700 mb-1">
                        Full Name *
                      </label>
                      <div className="relative">
                        <UserIcon className="w-[18px] h-[18px] text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={signupName}
                          onChange={(e) => setSignupName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full pl-10 pr-3.5 py-2.5 border border-black/[0.12] rounded-xl text-sm text-neutral-900 focus:outline-none focus:border-neutral-900"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-semibold text-neutral-700 mb-1">
                          Mobile / WhatsApp *
                        </label>
                        <div className="relative">
                          <Phone className="w-[18px] h-[18px] text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="tel"
                            required
                            value={signupPhone}
                            onChange={(e) => setSignupPhone(e.target.value)}
                            placeholder="9654592803"
                            className="w-full pl-10 pr-3 py-2.5 border border-black/[0.12] rounded-xl text-sm text-neutral-900 focus:outline-none focus:border-neutral-900"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-neutral-700 mb-1">
                          Email
                        </label>
                        <div className="relative">
                          <Mail className="w-[18px] h-[18px] text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            value={signupEmail}
                            onChange={(e) => setSignupEmail(e.target.value)}
                            placeholder="name@company.com"
                            className="w-full pl-10 pr-3 py-2.5 border border-black/[0.12] rounded-xl text-sm text-neutral-900 focus:outline-none focus:border-neutral-900"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">
                          Company / Workshop Name
                        </label>
                        <div className="relative">
                          <Building2 className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={signupCompany}
                            onChange={(e) => setSignupCompany(e.target.value)}
                            placeholder="e.g. MK Precision Works"
                            className="w-full pl-9 pr-2.5 py-2.5 border border-black/[0.12] rounded-xl text-sm text-neutral-900 focus:outline-none focus:border-neutral-900"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">
                          GSTIN (Optional)
                        </label>
                        <input
                          type="text"
                          value={signupGstin}
                          onChange={(e) => setSignupGstin(e.target.value)}
                          placeholder="07AAAAA0000A1Z5"
                          className="w-full px-3 py-2.5 border border-black/[0.12] rounded-xl text-sm text-neutral-900 focus:outline-none focus:border-neutral-900"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-neutral-700 mb-1">
                        Set Password
                      </label>
                      <div className="relative">
                        <Lock className="w-[18px] h-[18px] text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="password"
                          value={signupPassword}
                          onChange={(e) => setSignupPassword(e.target.value)}
                          placeholder="Create a password"
                          className="w-full pl-10 pr-3.5 py-2.5 border border-black/[0.12] rounded-xl text-sm text-neutral-900 focus:outline-none focus:border-neutral-900"
                        />
                      </div>
                    </div>

                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_SNAPPY}
                      disabled={isLoading}
                      className="w-full bg-[#FF580D] hover:bg-[#e04d0b] text-white text-sm font-bold py-3.5 px-4 rounded-full flex items-center justify-center gap-2 transition-colors shadow-xs"
                    >
                      <span>{isLoading ? 'Registering...' : 'Register & Proceed to Checkout'}</span>
                      <ArrowRight className="w-[18px] h-[18px]" />
                    </motion.button>
                  </form>
                )}

                <div className="bg-[#f5f5f7] rounded-xl p-3 flex items-center gap-2.5 text-xs text-[#515154] border border-black/[0.06]">
                  <ShieldCheck className="w-[18px] h-[18px] text-emerald-600 shrink-0" />
                  <span>Free exploration: You only need to sign in when purchasing items.</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
