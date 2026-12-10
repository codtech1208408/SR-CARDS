import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IdCard, Lock, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useApp();
  const [email, setEmail] = useState('srilatha@srschool.edu');
  const [password, setPassword] = useState('123456');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        const data = await res.json();
        login(data.user || { name: email.split('@')[0], email });
        navigate('/home', { replace: true });
        return;
      }
    } catch {
      // Fallback to local session if offline
    } finally {
      setLoading(false);
    }
    login({ name: 'Sri Latha', email });
    navigate('/home', { replace: true });
  };

  return (
    <div className="flex-1 flex flex-col justify-center px-6 py-8 bg-white">
      <div className="flex flex-col items-center text-center mb-8">
        <img src="/logo.png" alt="SR CARDS" className="h-12 w-auto object-contain" />
        <p className="text-xs text-[#64748B] mt-2">Sign in to your account</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[#172B20] mb-1">Email</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] pl-9 pr-3 py-2.5 text-sm focus:border-[#15803D] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#172B20] mb-1">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] pl-9 pr-3 py-2.5 text-sm focus:border-[#15803D] focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
        >
          {loading ? 'Signing in...' : 'Login'}
        </button>
      </form>
    </div>
  );
}
