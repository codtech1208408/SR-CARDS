import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ShieldCheck,
  UserCheck,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  Sparkles,
  KeyRound,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { DEFAULT_ADMIN_ACCOUNT, ADMIN_DEMO_PASSWORD } from '../../data/adminSampleData';
import { usePageSEO } from '../../utils/seo';

export default function AdminLogin() {
  usePageSEO({
    title: 'Admin Login | SR CARDS Control Centre',
    description: 'Authorised administrator sign-in for the SR CARDS Admin Panel.',
    path: '/admin/login',
  });

  const navigate = useNavigate();
  const location = useLocation();
  const { loginAdmin, resetAdminPassword } = useAdmin();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // Forgot password inline mode
  const [forgotMode, setForgotMode] = useState(false);
  const [resetId, setResetId] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  const from = location.state?.from || '/admin';

  const handleDemoFill = () => {
    setIdentifier(DEFAULT_ADMIN_ACCOUNT.email);
    setPassword(ADMIN_DEMO_PASSWORD);
    setError('');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError('Please enter admin email or username.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    const res = loginAdmin({ identifier, password });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate(from, { replace: true });
  };

  const handleReset = (e) => {
    e.preventDefault();
    if (!resetId.trim()) {
      setError('Enter authorised admin email or username.');
      return;
    }
    if (!newPass || newPass.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (newPass !== confirmPass) {
      setError('Passwords do not match.');
      return;
    }
    const ok = resetAdminPassword(resetId, newPass);
    if (!ok) {
      setError('No matching administrator account found.');
      return;
    }
    setError('');
    setResetSuccess(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0FDF4] via-white to-[#DCFCE7]/50 flex flex-col justify-center py-10 px-4 sm:px-6">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2">
            <img src="/logo.png" alt="SR CARDS Logo" className="h-10 w-auto object-contain" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] hover:text-[#14532D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Public Site
          </Link>
        </div>

        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-9 card-shadow">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#14532D]">
              {forgotMode ? (
                <>
                  <KeyRound className="h-3.5 w-3.5" />
                  Admin Password Reset
                </>
              ) : (
                <>
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Authorised Access Only
                </>
              )}
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#172B20]">
              {forgotMode ? 'Reset Admin Password' : 'Admin Panel Login'}
            </h1>
            <p className="mt-1.5 text-sm text-[#64748B]">
              {forgotMode
                ? 'Verify your admin username or email to set a new password.'
                : 'Sign in to manage orders, printing files, dispatch, users, and templates.'}
            </p>
          </div>

          {!forgotMode && (
            <div className="mb-5 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] p-3.5 flex items-center justify-between gap-3">
              <div className="text-xs text-[#14532D]">
                <p className="font-bold">Demo Admin Credentials</p>
                <p className="text-[#64748B] mt-0.5">
                  {DEFAULT_ADMIN_ACCOUNT.email} / {ADMIN_DEMO_PASSWORD}
                </p>
              </div>
              <button
                type="button"
                onClick={handleDemoFill}
                className="inline-flex items-center gap-1 shrink-0 rounded-lg bg-white border border-[#15803D] px-3 py-1.5 text-xs font-semibold text-[#15803D] hover:bg-[#DCFCE7]/50 transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Fill Demo
              </button>
            </div>
          )}

          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          {forgotMode ? (
            resetSuccess ? (
              <div className="rounded-2xl bg-[#F0FDF4] border border-[#DCFCE7] p-6 text-center space-y-4">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#15803D]" />
                <p className="text-sm font-medium text-[#14532D]">
                  Admin password updated. You can now sign in.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForgotMode(false);
                    setResetSuccess(false);
                    setResetId('');
                    setNewPass('');
                    setConfirmPass('');
                  }}
                  className="w-full rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#14532D]"
                >
                  Back to Admin Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleReset} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-[#172B20] mb-1.5">
                    Admin Email or Username *
                  </label>
                  <input
                    type="text"
                    value={resetId}
                    onChange={(e) => {
                      setResetId(e.target.value);
                      setError('');
                    }}
                    placeholder="admin@srcards.com or admin"
                    className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#172B20] mb-1.5">
                    New Password *
                  </label>
                  <input
                    type="password"
                    value={newPass}
                    onChange={(e) => {
                      setNewPass(e.target.value);
                      setError('');
                    }}
                    placeholder="Minimum 6 characters"
                    className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#172B20] mb-1.5">
                    Confirm New Password *
                  </label>
                  <input
                    type="password"
                    value={confirmPass}
                    onChange={(e) => {
                      setConfirmPass(e.target.value);
                      setError('');
                    }}
                    placeholder="Re-enter password"
                    className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-[#15803D] px-5 py-3 text-sm font-bold text-white hover:bg-[#14532D]"
                  >
                    Reset Password
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotMode(false);
                      setError('');
                    }}
                    className="rounded-xl border border-[#E2E8F0] px-4 py-3 text-sm font-semibold text-[#172B20] hover:bg-[#F8FAFC]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )
          ) : (
            <form onSubmit={handleLogin} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="admin-identifier"
                  className="block text-sm font-semibold text-[#172B20] mb-1.5"
                >
                  Admin Email / Username *
                </label>
                <div className="relative">
                  <UserCheck className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                  <input
                    id="admin-identifier"
                    type="text"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      setError('');
                    }}
                    placeholder="admin@srcards.com or admin"
                    className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-sm font-semibold text-[#172B20] mb-1.5"
                >
                  Password *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError('');
                    }}
                    placeholder="Enter admin password"
                    className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-11 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#15803D]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2 text-sm text-[#172B20] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-[#CBD5E1] text-[#15803D] focus:ring-[#15803D]"
                  />
                  <span>Remember Me</span>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setForgotMode(true);
                    setError('');
                  }}
                  className="text-sm font-semibold text-[#15803D] hover:text-[#14532D]"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#14532D] px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#15803D] transition-colors"
              >
                <LogIn className="h-4 w-4" />
                Login to Admin Panel
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
