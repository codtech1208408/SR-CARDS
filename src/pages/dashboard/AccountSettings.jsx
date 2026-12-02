import { useState } from 'react';
import { Lock, Eye, EyeOff, Bell, CheckCircle2, Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePageSEO } from '../../utils/seo';

export default function AccountSettings() {
  usePageSEO({
    title: 'Account Settings | SR CARDS Dashboard',
    description: 'Manage your SR CARDS password and notification preferences.',
    path: '/dashboard/settings',
  });

  const { currentUser, resetUserPassword, settings, updateSettings } = useAuth();

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [passError, setPassError] = useState('');
  const [passSuccess, setPassSuccess] = useState(false);

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPassSuccess(false);

    if (passwords.currentPassword !== currentUser?.password) {
      setPassError('Current password is incorrect.');
      return;
    }
    if (!passwords.newPassword || passwords.newPassword.length < 6) {
      setPassError('New password must be at least 6 characters.');
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      setPassError('New passwords do not match.');
      return;
    }

    resetUserPassword(currentUser.email || currentUser.mobile, passwords.newPassword);
    setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setPassError('');
    setPassSuccess(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">Account Settings</h1>
        <p className="text-sm text-[#64748B] mt-1">
          Update your account security and order notification preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Password Change */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 card-shadow">
          <div className="flex items-center gap-2 mb-4">
            <Lock className="h-5 w-5 text-[#15803D]" />
            <h2 className="text-lg font-bold text-[#172B20]">Change Password</h2>
          </div>

          {passError && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
              {passError}
            </div>
          )}

          {passSuccess && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-2.5 text-xs font-medium text-[#14532D]">
              <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
              Password updated successfully.
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#172B20] mb-1">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={passwords.currentPassword}
                  onChange={(e) => {
                    setPasswords({ ...passwords, currentPassword: e.target.value });
                    setPassError('');
                  }}
                  className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 pr-10 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#172B20] mb-1">
                New Password
              </label>
              <input
                type={showPass ? 'text' : 'password'}
                value={passwords.newPassword}
                onChange={(e) => {
                  setPasswords({ ...passwords, newPassword: e.target.value });
                  setPassError('');
                }}
                className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#172B20] mb-1">
                Confirm New Password
              </label>
              <input
                type={showPass ? 'text' : 'password'}
                value={passwords.confirmPassword}
                onChange={(e) => {
                  setPasswords({ ...passwords, confirmPassword: e.target.value });
                  setPassError('');
                }}
                className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#14532D] transition-colors"
            >
              <Save className="h-4 w-4" />
              Update Password
            </button>
          </form>
        </div>

        {/* Notification Preferences */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 card-shadow">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="h-5 w-5 text-[#15803D]" />
            <h2 className="text-lg font-bold text-[#172B20]">Notification Preferences</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                key: 'emailAlerts',
                title: 'Email Order Updates',
                desc: 'Receive order confirmation, printing, and dispatch alerts by email.',
              },
              {
                key: 'smsAlerts',
                title: 'SMS Notifications',
                desc: 'Receive order status updates on your registered mobile number.',
              },
              {
                key: 'whatsappAlerts',
                title: 'WhatsApp Updates',
                desc: 'Get quick proof previews and delivery tracking via WhatsApp.',
              },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-start justify-between gap-4 rounded-xl border border-[#E2E8F0] p-4 cursor-pointer hover:bg-[#F8FAFC]"
              >
                <div>
                  <p className="text-sm font-bold text-[#172B20]">{item.title}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">{item.desc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings[item.key]}
                  onChange={(e) => updateSettings({ [item.key]: e.target.checked })}
                  className="mt-1 h-4 w-4 rounded border-[#CBD5E1] text-[#15803D] focus:ring-[#15803D]"
                />
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
