'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Share2,
  LayoutDashboard,
  PlusCircle,
  Link2,
  History,
  LogOut,
  User as UserIcon,
  Settings,
  HelpCircle,
  ChevronUp,
  Zap,
} from 'lucide-react';
import { fetchApi } from '@/lib/api';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ id: string; name: string; email: string } | null>(null);

  useEffect(() => {
    fetchApi<{ user: { id: string; name: string; email: string } }>('/auth/me')
      .then((data) => setUser(data.user))
      .catch(() => {
        setUser({ id: 'dev_user', name: 'Young Alaska', email: 'alskayng@gmail.com' });
      });
  }, []);

  const handleLogout = async () => {
    try {
      await fetchApi('/auth/logout', { method: 'POST' });
      router.push('/login');
    } catch {
      router.push('/login');
    }
  };

  const generalNav = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Create Post', href: '/create', icon: PlusCircle },
    { label: 'Social Accounts', href: '/accounts', icon: Link2 },
    { label: 'Post History', href: '/posts', icon: History },
  ];

  const supportNav = [
    { label: 'Settings', href: '#', icon: Settings },
    { label: 'Help', href: '#', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* ── Sidebar ── */}
      <aside className="w-[220px] bg-white border-r border-slate-200 flex flex-col justify-between py-6 flex-shrink-0">
        <div>
          {/* Brand */}
          <div className="px-5 mb-8">
            <Link href="/dashboard" className="flex items-center space-x-2.5">
              <div className="h-8 w-8 rounded-xl bg-teal-600 flex items-center justify-center shadow-sm shadow-teal-600/30">
                <Share2 className="h-4 w-4 text-white" />
              </div>
              <span className="text-base font-extrabold tracking-tight text-slate-900">AutoPost</span>
            </Link>
          </div>

          {/* General Section */}
          <div className="px-3 mb-6">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 px-2 mb-2">General</p>
            <nav className="space-y-0.5">
              {generalNav.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 ${
                      isActive
                        ? 'seq-nav-active'
                        : 'text-slate-500 font-medium hover:bg-slate-50 hover:text-slate-800'
                    }`}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Support Section */}
          <div className="px-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 px-2 mb-2">Support</p>
            <nav className="space-y-0.5">
              {supportNav.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center space-x-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-all duration-150"
                  >
                    <Icon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              {/* Pro Mode Toggle */}
              <div className="flex items-center space-x-2.5 px-3 py-2.5 rounded-xl">
                <Zap className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span className="text-sm font-medium text-slate-500 flex-1">Pro Mode</span>
                <div className="relative">
                  <div className="w-9 h-5 bg-teal-600 rounded-full shadow-inner cursor-pointer">
                    <div className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow-sm" />
                  </div>
                </div>
              </div>
            </nav>
          </div>
        </div>

        {/* User Footer */}
        <div className="px-3">
          <div className="p-3 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors group">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="h-8 w-8 rounded-full bg-teal-100 border border-teal-200 flex items-center justify-center flex-shrink-0">
                  <UserIcon className="w-4 h-4 text-teal-700" />
                </div>
                <div className="overflow-hidden">
                  <div className="text-xs font-bold text-slate-800 truncate max-w-[100px]">
                    {user?.name?.split(' ')[0] || 'Creator'}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate max-w-[110px]">{user?.email || 'creator@autopost.io'}</div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="text-slate-400 hover:text-rose-500 p-1 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <p className="text-center text-[10px] text-slate-300 mt-4">© 2026 AutoPost Inc.</p>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main className="flex-1 min-h-screen overflow-y-auto bg-slate-100">
        <div className="max-w-6xl mx-auto px-8 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
