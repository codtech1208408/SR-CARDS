import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, LogIn, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DEFAULT_DEMO_USER } from '../data/accountSampleData';
import { usePageSEO } from '../utils/seo';
import { validateLoginForm } from '../utils/validation';

export default function Login() {
  usePageSEO({
    title: 'Login | SR CARDS',
    description:
      'Sign in to your SR CARDS user account using your registered mobile number or email address.',
    path: '/login',
  });

  const navigate = useNavigate();
  const location = useLocation();
  const { loginUser } = useAuth();

  const [values, setValues] = useState({
    identifier: '',
    password: '',
    rememberMe: true,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const from = location.state?.from || '/dashboard';

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) setServerError('');
  };

  const handleDemoFill = () => {
    setValues({
      identifier: DEFAULT_DEMO_USER.email,
      password: DEFAULT_DEMO_USER.password,
      rememberMe: true,
    });
    setErrors({});
    setServerError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateLoginForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const res = loginUser({
      identifier: values.identifier,
      password: values.password,
    });

    if (!res.ok) {
      setServerError(res.error);
      return;
    }

    navigate(from, { replace: true });
  };

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-[#F0FDF4] to-white min-h-[calc(100vh-140px)] flex items-center">
      <div className="mx-auto w-full max-w-md px-4 sm:px-6">
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-9 card-shadow">
          <div className="text-center mb-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#14532D]">
              Account Login
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#172B20]">
              Welcome Back
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              Sign in with your mobile number or email address to access your dashboard.
            </p>
          </div>

          {/* Demo Account Quick Fill */}
          <div className="mb-5 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] p-3.5 flex items-center justify-between gap-3">
            <div className="text-xs text-[#14532D]">
              <p className="font-bold">Demo Account Ready</p>
              <p className="text-[#64748B] mt-0.5">
                {DEFAULT_DEMO_USER.email} / {DEFAULT_DEMO_USER.password}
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

          {serverError && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Email or Mobile */}
            <div>
              <label
                htmlFor="identifier"
                className="block text-sm font-semibold text-[#172B20] mb-1.5"
              >
                Mobile Number or Email Address *
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                <input
                  id="identifier"
                  name="identifier"
                  type="text"
                  value={values.identifier}
                  onChange={handleChange}
                  placeholder="9876543210 or admin@riverdale.edu"
                  className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                />
              </div>
              {errors.identifier && (
                <p className="mt-1 text-xs text-red-600">{errors.identifier}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-[#172B20] mb-1.5">
                Password *
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={values.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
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
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <label className="inline-flex items-center gap-2 text-sm text-[#172B20] cursor-pointer">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={values.rememberMe}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-[#CBD5E1] text-[#15803D] focus:ring-[#15803D]"
                />
                <span>Remember Me</span>
              </label>

              <Link
                to="/forgot-password"
                className="text-sm font-semibold text-[#15803D] hover:text-[#14532D]"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#14532D] transition-colors"
            >
              <LogIn className="h-4 w-4" />
              Login
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#64748B]">
            New to SR CARDS?{' '}
            <Link to="/register" className="font-bold text-[#15803D] hover:text-[#14532D]">
              Create New Account
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
