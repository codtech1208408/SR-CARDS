import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePageSEO } from '../utils/seo';
import { validateRegistrationForm } from '../utils/validation';

export default function Register() {
  usePageSEO({
    title: 'Create Account | SR CARDS',
    description:
      'Register your school, college, company or organisation account on SR CARDS to design and order ID cards.',
    path: '/register',
  });

  const navigate = useNavigate();
  const { registerUser } = useAuth();

  const [values, setValues] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Optional OTP state
  const [useOtp, setUseOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpMessage, setOtpMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) setServerError('');
  };

  const handleSendOtp = () => {
    setOtpSent(true);
    setOtpVerified(false);
    setOtpMessage('Demo OTP sent! Use code 123456 to verify (optional).');
  };

  const handleVerifyOtp = () => {
    if (otpCode.trim() === '123456') {
      setOtpVerified(true);
      setOtpMessage('Mobile / Email OTP verified.');
    } else {
      setOtpMessage('Invalid demo OTP. Enter 123456 or uncheck OTP.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateRegistrationForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (useOtp && !otpVerified) {
      setServerError('Please verify the optional OTP (123456) or disable OTP verification.');
      return;
    }

    const res = registerUser(values);
    if (!res.ok) {
      setServerError(res.error);
      return;
    }

    navigate('/dashboard');
  };

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-[#F0FDF4] to-white min-h-[calc(100vh-140px)] flex items-center">
      <div className="mx-auto w-full max-w-xl px-4 sm:px-6">
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-10 card-shadow">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#14532D]">
              <ShieldCheck className="h-3.5 w-3.5" />
              User Registration
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#172B20]">
              Create Your SR CARDS Account
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              Register your school, college, company or organisation to manage ID cards and orders.
            </p>
          </div>

          {serverError && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-semibold text-[#172B20] mb-1.5">
                Full Name *
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={values.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                />
              </div>
              {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
            </div>

            {/* Email Address & Mobile Number */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#172B20] mb-1.5">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="name@institution.edu"
                    className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="mobile" className="block text-sm font-semibold text-[#172B20] mb-1.5">
                  Mobile Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    value={values.mobile}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                  />
                </div>
                {errors.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>}
              </div>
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
                  placeholder="Minimum 6 characters"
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

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-semibold text-[#172B20] mb-1.5"
              >
                Confirm Password *
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  value={values.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-11 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#15803D]"
                >
                  {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Optional OTP Verification */}
            <div className="rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] p-4 space-y-3">
              <label className="flex items-center gap-2.5 cursor-pointer text-sm font-medium text-[#14532D]">
                <input
                  type="checkbox"
                  checked={useOtp}
                  onChange={(e) => {
                    setUseOtp(e.target.checked);
                    setOtpSent(false);
                    setOtpVerified(false);
                    setOtpMessage('');
                  }}
                  className="h-4 w-4 rounded border-[#15803D] text-[#15803D] focus:ring-[#15803D]"
                />
                <span>Verify with OTP (Optional)</span>
              </label>

              {useOtp && (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="rounded-lg bg-white border border-[#15803D] px-3 py-1.5 text-xs font-semibold text-[#15803D] hover:bg-[#DCFCE7]/50 transition-colors"
                    >
                      {otpSent ? 'Resend OTP' : 'Send Demo OTP'}
                    </button>
                    {otpSent && !otpVerified && (
                      <>
                        <input
                          type="text"
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value)}
                          placeholder="Enter 123456"
                          maxLength={6}
                          className="w-32 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs focus:border-[#15803D] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleVerifyOtp}
                          className="rounded-lg bg-[#15803D] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#14532D]"
                        >
                          Verify
                        </button>
                      </>
                    )}
                    {otpVerified && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D]">
                        <CheckCircle2 className="h-4 w-4" />
                        Verified
                      </span>
                    )}
                  </div>
                  {otpMessage && <p className="text-xs text-[#14532D]">{otpMessage}</p>}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#14532D] transition-colors"
            >
              Create Account
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#64748B]">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-[#15803D] hover:text-[#14532D]">
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
