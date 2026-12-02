import { useState } from 'react';
import { X, Lock, Mail, User, Building2, CheckCircle2 } from 'lucide-react';

export default function AuthModal({ isOpen, initialMode = 'login', onClose }) {
  const [mode, setMode] = useState(initialMode);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4] hover:text-[#14532D] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 text-center">
          <span className="inline-block rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#14532D] mb-3">
            Frontend Demo Interface
          </span>
          <h2 id="auth-modal-title" className="text-2xl font-bold text-[#172B20]">
            {mode === 'login' ? 'Welcome Back to SR CARDS' : 'Create Your SR CARDS Account'}
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            {mode === 'login'
              ? 'Sign in to access your ID card templates and orders.'
              : 'Register your school, college or organisation.'}
          </p>
        </div>

        {submitted ? (
          <div className="rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#15803D] mb-3" />
            <h3 className="text-lg font-semibold text-[#14532D]">
              {mode === 'login' ? 'Demo Login Preview' : 'Demo Registration Preview'}
            </h3>
            <p className="mt-2 text-sm text-[#64748B]">
              Authentication is a frontend placeholder in this phase. Full account access will be
              available in Phase 2.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-5 w-full rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D] transition-colors"
            >
              Continue Exploring
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-[#172B20] mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#172B20] mb-1">
                    Organisation / Institution
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                    <input
                      type="text"
                      required
                      placeholder="School, college or company name"
                      className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-[#172B20] mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                <input
                  type="email"
                  required
                  placeholder="you@organisation.com"
                  className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#172B20] mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#15803D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#14532D] transition-colors shadow-sm"
            >
              {mode === 'login' ? 'Login' : 'Sign Up'}
            </button>

            <p className="text-center text-sm text-[#64748B] pt-2">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                type="button"
                onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                className="font-semibold text-[#15803D] hover:text-[#14532D]"
              >
                {mode === 'login' ? 'Sign Up' : 'Login'}
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
