'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Share2,
  LayoutDashboard,
  PlusSquare,
  Users,
  History,
  LogOut,
  User as UserIcon,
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
        // Fallback for dev mode
        setUser({ id: 'dev_user', name: 'Creator', email: 'creator@example.com' });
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

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Create Post', href: '/create', icon: PlusSquare },
    { label: 'Social Accounts', href: '/accounts', icon: Users },
    { label: 'Post History', href: '/posts', icon: History },
  ];

  return (
    <div className="min-h-screen bg-[#090d16] flex text-slate-100">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-slate-800/80 bg-[#0c111d] flex flex-col justify-between p-6">
        <div>
          {/* Brand */}
          <Link href="/dashboard" className="flex items-center space-x-3 mb-10">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-[2px] shadow-lg shadow-indigo-500/20">
              <div className="h-full w-full bg-[#090d16] rounded-[10px] flex items-center justify-center">
                <Share2 className="h-5 w-5 text-indigo-400" />
              </div>
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              AutoPost
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Footer */}
        <div className="pt-6 border-t border-slate-800/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 overflow-hidden">
              <div className="h-9 w-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0">
                <UserIcon className="w-4 h-4 text-slate-300" />
              </div>
              <div className="overflow-hidden text-xs">
                <div className="font-semibold text-slate-200 truncate">{user?.name || 'Creator'}</div>
                <div className="text-slate-500 truncate">{user?.email || 'creator@autopost.io'}</div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="text-slate-400 hover:text-red-400 p-2 rounded-lg transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
