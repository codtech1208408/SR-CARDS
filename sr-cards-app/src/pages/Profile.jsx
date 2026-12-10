import { useNavigate } from 'react-router-dom';
import { LogOut, User, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import BottomNav from '../components/BottomNav';

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useApp();

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <h1 className="text-base font-bold text-[#172B20]">Profile</h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 flex items-center gap-3.5 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#15803D] text-white font-extrabold text-lg">
            {(user?.name || 'S').charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-base font-extrabold text-[#172B20]">{user?.name || 'Sri Latha'}</p>
            <p className="text-xs text-[#64748B] flex items-center gap-1 mt-0.5">
              <Mail className="h-3.5 w-3.5" />
              {user?.email || 'srilatha@srschool.edu'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            logout();
            navigate('/login', { replace: true });
          }}
          className="w-full flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white py-3 text-sm font-bold text-red-600"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </main>

      <BottomNav />
    </div>
  );
}
