'use client';

import { useEffect, useState } from 'react';
import { Plus, CheckCircle2, Trash2, ExternalLink, Wifi, WifiOff, Search, ArrowUpRight } from 'lucide-react';
import { fetchApi } from '@/lib/api';

interface SocialAccount {
  id: string;
  provider: 'TIKTOK' | 'INSTAGRAM' | 'FACEBOOK' | 'YOUTUBE';
  displayName: string;
  username: string | null;
  status: string;
  createdAt: string;
}

const PROVIDER_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  TIKTOK: { label: 'TikTok', color: '#ff0050', bg: '#fff0f3' },
  INSTAGRAM: { label: 'Instagram', color: '#e1306c', bg: '#fff0f5' },
  FACEBOOK: { label: 'Facebook', color: '#1877f2', bg: '#f0f5ff' },
  YOUTUBE: { label: 'YouTube', color: '#ff0000', bg: '#fff0f0' },
};

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<SocialAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [connectingKey, setConnectingKey] = useState<string | null>(null);

  const loadAccounts = () => {
    fetchApi<SocialAccount[]>('/social-accounts')
      .then((data) => { setAccounts(data); setLoading(false); })
      .catch(() => {
        setAccounts([
          { id: '1', provider: 'TIKTOK',    displayName: 'TikTok Gaming',           username: '@creator_tt', status: 'ACTIVE', createdAt: new Date().toISOString() },
          { id: '2', provider: 'INSTAGRAM', displayName: 'IG Reels Account',         username: '@creator_ig', status: 'ACTIVE', createdAt: new Date().toISOString() },
          { id: '3', provider: 'FACEBOOK',  displayName: 'Official Facebook Page',   username: '@creator_fb', status: 'ACTIVE', createdAt: new Date().toISOString() },
          { id: '4', provider: 'YOUTUBE',   displayName: 'YouTube Shorts Channel',   username: '@creator_yt', status: 'ACTIVE', createdAt: new Date().toISOString() },
        ]);
        setLoading(false);
      });
  };

  useEffect(() => { loadAccounts(); }, []);

  const handleConnect = async (provider: string) => {
    setConnectingKey(provider);
    try {
      const res = await fetchApi<{ url: string }>(`/oauth/${provider.toLowerCase()}/start`);
      if (res.url) window.location.href = res.url;
    } catch (err: any) {
      alert(`OAuth initialization failed: ${err.message}`);
    } finally {
      setConnectingKey(null);
    }
  };

  const handleDisconnect = async (id: string) => {
    if (!confirm('Disconnect this social account?')) return;
    try {
      await fetchApi(`/social-accounts/${id}`, { method: 'DELETE' });
      setAccounts(accounts.filter((a) => a.id !== id));
    } catch (err: any) {
      alert(`Failed to disconnect: ${err.message}`);
    }
  };

  const CONNECT_CARDS = [
    { key: 'TIKTOK',    platforms: ['TikTok'] },
    { key: 'INSTAGRAM', platforms: ['Instagram Reels'] },
    { key: 'FACEBOOK',  platforms: ['Facebook Page'] },
    { key: 'YOUTUBE',   platforms: ['YouTube Shorts'] },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Social Accounts</h1>
          <p className="text-sm text-slate-500 font-medium mt-0.5">Connect OAuth channels to publish video content across platforms</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <input
              type="text"
              placeholder="Search accounts…"
              className="pl-8 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 placeholder-slate-400 focus:outline-none focus:border-teal-500 w-48 shadow-sm"
            />
            <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
          </div>
        </div>
      </div>

      {/* Connect Platform Cards */}
      <div className="seq-card p-6 animate-fade-in">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Connect a Platform</h2>
            <p className="text-xs text-slate-400 font-medium mt-0.5">Authorize via official OAuth to enable publishing</p>
          </div>
          <span className="seq-badge-success">4 Supported</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CONNECT_CARDS.map((p) => {
            const cfg = PROVIDER_CONFIG[p.key];
            const isConnected = accounts.some((a) => a.provider === p.key && a.status === 'ACTIVE');
            return (
              <button
                key={p.key}
                onClick={() => !isConnected && handleConnect(p.key)}
                disabled={connectingKey === p.key || isConnected}
                className={`group flex flex-col items-center justify-center p-5 rounded-2xl border-2 transition-all duration-200 ${
                  isConnected
                    ? 'border-teal-200 bg-teal-50 cursor-default'
                    : 'border-dashed border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50/40 cursor-pointer'
                }`}
              >
                <div
                  className="h-11 w-11 rounded-2xl flex items-center justify-center mb-3 shadow-sm"
                  style={{ backgroundColor: cfg.bg }}
                >
                  <span className="h-5 w-5 rounded-full inline-block" style={{ backgroundColor: cfg.color }} />
                </div>
                <span className="text-xs font-bold text-slate-800">{cfg.label}</span>
                {isConnected ? (
                  <span className="text-[10px] text-teal-600 font-bold mt-1 flex items-center space-x-0.5">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Connected</span>
                  </span>
                ) : (
                  <span className="text-[10px] text-slate-400 font-medium mt-1 group-hover:text-teal-600 transition-colors">
                    {connectingKey === p.key ? 'Connecting…' : 'Click to connect'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Connected Accounts Table */}
      <div className="seq-card animate-fade-in-delay-1">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <Wifi className="w-4 h-4 text-teal-600" />
            <span className="text-sm font-bold text-slate-900">Connected Channels</span>
            <span className="ml-1 px-2 py-0.5 rounded-full bg-teal-50 text-teal-600 text-[10px] font-bold border border-teal-100">
              {accounts.length}
            </span>
          </div>
          <button className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl seq-btn-primary text-xs">
            <Plus className="w-3.5 h-3.5" />
            <span>Add Account</span>
          </button>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-4 gap-4 px-6 py-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
          <span>ACCOUNT</span>
          <span>PLATFORM</span>
          <span>STATUS</span>
          <span>ACTIONS</span>
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-slate-50">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="grid grid-cols-4 gap-4 px-6 py-4 items-center">
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 rounded-xl shimmer" />
                  <div className="space-y-1.5">
                    <div className="h-3 w-24 shimmer rounded" />
                    <div className="h-2.5 w-16 shimmer rounded" />
                  </div>
                </div>
                <div className="h-3 w-20 shimmer rounded" />
                <div className="h-5 w-16 shimmer rounded-full" />
                <div className="flex space-x-2">
                  <div className="h-7 w-16 shimmer rounded-lg" />
                  <div className="h-7 w-7 shimmer rounded-lg" />
                </div>
              </div>
            ))
          ) : accounts.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <WifiOff className="w-8 h-8 text-slate-200 mx-auto mb-2" />
              <p className="text-xs text-slate-400 font-medium">No accounts connected yet.</p>
              <p className="text-[11px] text-slate-300 mt-0.5">Click a platform above to get started.</p>
            </div>
          ) : (
            accounts.map((acc) => {
              const cfg = PROVIDER_CONFIG[acc.provider] || { label: acc.provider, color: '#64748b', bg: '#f8fafc' };
              return (
                <div key={acc.id} className="grid grid-cols-4 gap-4 px-6 py-4 items-center hover:bg-slate-50/60 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="h-8 w-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: cfg.bg }}>
                      <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: cfg.color }} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">{acc.displayName}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{acc.username || acc.provider}</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-slate-700">{cfg.label}</span>
                  </div>

                  <div>
                    <span className={acc.status === 'ACTIVE' ? 'seq-badge-success' : 'seq-badge-pending'}>
                      {acc.status === 'ACTIVE' ? 'Active' : acc.status}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <a
                      href={`#`}
                      className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold text-slate-600 border border-slate-200 bg-white hover:bg-slate-50 hover:text-teal-700 hover:border-teal-200 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>View</span>
                    </a>
                    <button
                      onClick={() => handleDisconnect(acc.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 border border-slate-200 hover:border-rose-100 transition-colors"
                      title="Disconnect"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
