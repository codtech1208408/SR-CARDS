import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, KeyRound, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePageSEO } from '../utils/seo';
import { isValidEmail, isValidMobile } from '../utils/validation';

export default function ForgotPassword() {
  usePageSEO({
    title: 'Forgot Password | SR CARDS',
    description: 'Reset your SR CARDS account password using your registered mobile number or email.',
    path: '/forgot-password',
  });

  const { findAccountByIdentifier, resetUserPassword } = useAuth();

  const [step, setStep] = useState(1); // 1: identifier, 2: optional OTP, 3: reset password, 4: done
  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');

  const handleIdentifierSubmit = (e) => {
    e.preventDefault();
    const clean = identifier.trim();
    if (!clean || (!isValidEmail(clean) && !isValidMobile(clean))) {
      setError('Please enter a valid registered email address or 10-digit mobile number.');
      return;
    }

    const found = findAccountByIdentifier(clean);
    if (!found) {
      setError('No registered account found for that email or mobile number.');
      return;
    }

    setError('');
    setStep(2);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp.trim() && otp.trim() !== '123456') {
      setError('Invalid demo OTP. Enter 123456 or click Skip Optional OTP.');
      return;
    }
    setError('');
    setStep(3);
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New passwords do not match.');
      return;
    }

    resetUserPassword(identifier, newPassword);
    setError('');
    setStep(4);
  };

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-[#F0FDF4] to-white min-h-[calc(100vh-140px)] flex items-center">
      <div className="mx-auto w-full max-w-md px-4 sm:px-6">
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-9 card-shadow">
          <div className="text-center mb-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#14532D]">
              <KeyRound className="h-3.5 w-3.5" />
              Account Recovery
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#172B20]">
              {step === 4 ? 'Password Reset Complete' : 'Reset Your Password'}
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              {step === 1 && 'Enter your registered mobile number or email address to continue.'}
              {step === 2 && 'Verify with the optional demo OTP (123456) or skip directly to reset.'}
              {step === 3 && 'Create a strong new password for your SR CARDS account.'}
              {step === 4 && 'Your password has been updated. You can now log in.'}
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {step === 1 && (
            <form onSubmit={handleIdentifierSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="reset-identifier"
                  className="block text-sm font-semibold text-[#172B20] mb-1.5"
                >
                  Registered Mobile Number or Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                  <input
                    id="reset-identifier"
                    type="text"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      setError('');
                    }}
                    placeholder="9876543210 or admin@riverdale.edu"
                    className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#14532D] transition-colors"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] p-3.5 text-xs text-[#14532D]">
                Account located for <span className="font-bold">{identifier}</span>. Demo OTP is{' '}
                <span className="font-bold">123456</span>.
              </div>

              <div>
                <label htmlFor="otp" className="block text-sm font-semibold text-[#172B20] mb-1.5">
                  OTP Code (Optional)
                </label>
                <input
                  id="otp"
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter 123456"
                  className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[#15803D] px-5 py-3 text-sm font-bold text-white hover:bg-[#14532D] transition-colors"
                >
                  Verify &amp; Continue
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep(3);
                  }}
                  className="rounded-xl border border-[#E2E8F0] px-4 py-3 text-sm font-semibold text-[#172B20] hover:bg-[#F0FDF4]"
                >
                  Skip OTP
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleResetSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="newPassword"
                  className="block text-sm font-semibold text-[#172B20] mb-1.5"
                >
                  New Password *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                  <input
                    id="newPassword"
                    type={showNew ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => {
                      setNewPassword(e.target.value);
                      setError('');
                    }}
                    placeholder="Minimum 6 characters"
                    className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-11 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    aria-label={showNew ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#15803D]"
                  >
                    {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="confirmNewPassword"
                  className="block text-sm font-semibold text-[#172B20] mb-1.5"
                >
                  Confirm New Password *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                  <input
                    id="confirmNewPassword"
                    type={showConfirm ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setError('');
                    }}
                    placeholder="Re-enter new password"
                    className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-11 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    aria-label={showConfirm ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#15803D]"
                  >
                    {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#15803D] px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#14532D] transition-colors"
              >
                Reset Password
              </button>
            </form>
          )}

          {step === 4 && (
            <div className="rounded-2xl bg-[#F0FDF4] border border-[#DCFCE7] p-6 text-center space-y-4">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#15803D]" />
              <p className="text-sm text-[#14532D] font-medium">
                You can now log in using your new password.
              </p>
              <Link
                to="/login"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-3 text-sm font-bold text-white hover:bg-[#14532D] transition-colors"
              >
                Go to Login
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}

          {step !== 4 && (
            <p className="mt-6 text-center text-sm text-[#64748B]">
              Remember your password?{' '}
              <Link to="/login" className="font-bold text-[#15803D] hover:text-[#14532D]">
                Back to Login
              </Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
