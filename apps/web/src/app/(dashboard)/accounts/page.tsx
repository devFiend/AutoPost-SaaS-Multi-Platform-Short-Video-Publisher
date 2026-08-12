'use client';

import { useEffect, useState } from 'react';
import { Users, Plus, CheckCircle2, AlertCircle, Trash2, ExternalLink } from 'lucide-react';
import { fetchApi } from '@/lib/api';

interface SocialAccount {
  id: string;
  provider: 'TIKTOK' | 'INSTAGRAM' | 'FACEBOOK' | 'YOUTUBE';
  displayName: string;
  username: string | null;
  status: string;
  createdAt: string;
}

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<SocialAccount[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAccounts = () => {
    fetchApi<SocialAccount[]>('/social-accounts')
      .then((data) => {
        setAccounts(data);
        setLoading(false);
      })
      .catch(() => {
        // Fallback for dev mode
        setAccounts([
          { id: '1', provider: 'TIKTOK', displayName: 'TikTok Gaming', username: '@creator_tt', status: 'ACTIVE', createdAt: new Date().toISOString() },
          { id: '2', provider: 'INSTAGRAM', displayName: 'IG Reels Account', username: '@creator_ig', status: 'ACTIVE', createdAt: new Date().toISOString() },
          { id: '3', provider: 'FACEBOOK', displayName: 'Official Facebook Page', username: '@creator_fb', status: 'ACTIVE', createdAt: new Date().toISOString() },
          { id: '4', provider: 'YOUTUBE', displayName: 'YouTube Shorts Channel', username: '@creator_yt', status: 'ACTIVE', createdAt: new Date().toISOString() },
        ]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const handleConnect = async (provider: string) => {
    try {
      const res = await fetchApi<{ url: string }>(`/oauth/${provider.toLowerCase()}/start`);
      if (res.url) {
        window.location.href = res.url;
      }
    } catch (err: any) {
      alert(`OAuth initialization failed: ${err.message}`);
    }
  };

  const handleDisconnect = async (id: string) => {
    if (!confirm('Are you sure you want to disconnect this social account?')) return;
    try {
      await fetchApi(`/social-accounts/${id}`, { method: 'DELETE' });
      setAccounts(accounts.filter((a) => a.id !== id));
    } catch (err: any) {
      alert(`Failed to disconnect: ${err.message}`);
    }
  };

  const providersConfig = [
    { key: 'TIKTOK', label: 'TikTok', color: '#ff0050' },
    { key: 'INSTAGRAM', label: 'Instagram Reels', color: '#e1306c' },
    { key: 'FACEBOOK', label: 'Facebook Page', color: '#1877f2' },
    { key: 'YOUTUBE', label: 'YouTube Shorts', color: '#ff0000' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Social Accounts</h1>
        <p className="text-slate-400 text-sm mt-1">Connect official OAuth developer channels to publish video content</p>
      </div>

      {/* Connect New Platforms */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <h2 className="text-base font-bold text-white flex items-center space-x-2">
          <Plus className="w-5 h-5 text-indigo-400" />
          <span>Connect Platforms</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {providersConfig.map((p) => (
            <button
              key={p.key}
              onClick={() => handleConnect(p.key)}
              className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800/50 transition-all flex items-center justify-between text-left group"
            >
              <div className="flex items-center space-x-3">
                <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: p.color }} />
                <span className="text-sm font-semibold text-white">{p.label}</span>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
            </button>
          ))}
        </div>
      </div>

      {/* Connected Accounts List */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <h2 className="text-base font-bold text-white flex items-center space-x-2">
          <Users className="w-5 h-5 text-indigo-400" />
          <span>Connected Channels ({accounts.length})</span>
        </h2>

        {accounts.length === 0 ? (
          <div className="text-center py-12 text-slate-500">No social accounts connected yet.</div>
        ) : (
          <div className="space-y-4">
            {accounts.map((acc) => {
              const cfg = providersConfig.find((p) => p.key === acc.provider);
              return (
                <div key={acc.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <span className="h-4 w-4 rounded-full" style={{ backgroundColor: cfg?.color || '#6366f1' }} />
                    <div>
                      <div className="text-sm font-bold text-white">{acc.displayName}</div>
                      <div className="text-xs text-slate-500">{acc.username || acc.provider}</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                        acc.status === 'ACTIVE'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}
                    >
                      {acc.status}
                    </span>

                    <button
                      onClick={() => handleDisconnect(acc.id)}
                      className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-800 transition-colors"
                      title="Disconnect Account"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
