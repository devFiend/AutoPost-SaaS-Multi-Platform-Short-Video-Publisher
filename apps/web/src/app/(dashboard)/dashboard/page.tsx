'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Users,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Plus,
  ArrowUpRight,
  Video,
  Clock,
  TrendingUp,
  TrendingDown,
  ArrowUp,
  RefreshCw,
  Filter,
  ArrowUpDown,
  MoreHorizontal,
} from 'lucide-react';
import { fetchApi } from '@/lib/api';

interface DashboardSummary {
  connectedAccounts: number;
  scheduledPosts: number;
  totalPosts: number;
  successfulPosts: number;
  failedPosts: number;
  successRate: number;
}

const BAR_DATA = [
  { up: 24, down: 12 }, { up: 38, down: 20 }, { up: 22, down: 15 },
  { up: 44, down: 10 }, { up: 36, down: 28 }, { up: 50, down: 16 },
  { up: 28, down: 22 }, { up: 58, down: 8 },  { up: 32, down: 18 },
  { up: 48, down: 14 }, { up: 20, down: 30 }, { up: 54, down: 12 },
  { up: 42, down: 20 }, { up: 64, down: 6 },  { up: 36, down: 24 },
  { up: 46, down: 10 }, { up: 30, down: 32 }, { up: 52, down: 14 },
  { up: 40, down: 18 }, { up: 60, down: 8 },
];

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary>({
    connectedAccounts: 4,
    scheduledPosts: 2,
    totalPosts: 12,
    successfulPosts: 11,
    failedPosts: 1,
    successRate: 92,
  });
  const [recentPosts, setRecentPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchApi<DashboardSummary>('/dashboard/summary').catch(() => null),
      fetchApi<any[]>('/dashboard/recent-posts').catch(() => null),
    ]).then(([sumData, postsData]) => {
      if (sumData) setSummary(sumData);
      if (postsData) setRecentPosts(postsData);
      setLoading(false);
    });
  }, []);

  const mockActivity = [
    { id: '1', name: 'TikTok Gaming Upload', amount: '+ 2 Posts', date: 'Oct 19, 2024', status: 'Success', method: 'TikTok', sub: '4 Networks' },
    { id: '2', name: 'Instagram Reels Drop', amount: '- 1 Retry', date: 'May 24, 2024', status: 'Pending', method: 'Instagram', sub: '3 Networks' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Search / Date Bar */}
      <div className="flex items-center justify-between">
        <div className="relative">
          <input
            type="text"
            placeholder="Search"
            className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 w-56 shadow-sm"
          />
          <svg className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 px-4 py-2 rounded-xl border border-slate-200 bg-white shadow-sm text-xs font-semibold text-slate-700">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>18 Oct 2024 – 18 Nov 2024</span>
          </div>
          <div className="flex items-center space-x-1 px-3 py-2 rounded-xl border border-slate-200 bg-white shadow-sm text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-50">
            <span>Last 30 days</span>
            <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl border border-slate-200 bg-white shadow-sm text-xs font-semibold text-slate-700 hover:bg-slate-50">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* ── Hero Balance Banner (Sequence Teal) ── */}
      <div className="seq-hero-banner p-7 animate-fade-in">
        <div className="flex items-start justify-between relative z-10">
          <div>
            <p className="text-teal-200 text-sm font-medium mb-1">Total Published Posts</p>
            <div className="flex items-baseline space-x-3">
              <span className="text-4xl font-extrabold text-white tracking-tight">
                {summary.totalPosts.toLocaleString()}
              </span>
              <span className="flex items-center space-x-1 text-teal-300 text-sm font-bold">
                <ArrowUpRight className="w-4 h-4" />
                <span>{summary.successRate}%</span>
              </span>
            </div>
            <p className="text-teal-300 text-xs mt-1 font-medium">Success rate across all destinations</p>
          </div>

          <div className="flex items-center space-x-2">
            <Link
              href="/create"
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold border border-white/20 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Post</span>
            </Link>
            <button className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-all">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
            <button className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-all">
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
            <button className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Main 2-column layout ── */}
      <div className="grid grid-cols-3 gap-5">
        {/* Left: Charts Column (2/3 width) */}
        <div className="col-span-2 space-y-5">
          {/* Publishing Activity Bar Chart */}
          <div className="seq-card p-6 animate-fade-in-delay-1">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <ArrowUpDown className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-bold text-slate-800">Publishing Activity</span>
              </div>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 rounded-lg text-xs font-semibold text-slate-500 hover:bg-slate-100">Weekly</button>
                <button className="px-3 py-1 rounded-lg text-xs font-bold text-white bg-teal-600 shadow-sm shadow-teal-600/20">Daily</button>
                <button className="flex items-center space-x-1 px-3 py-1 rounded-lg text-xs font-semibold text-slate-500 hover:bg-slate-100">
                  <Settings2 className="w-3.5 h-3.5" />
                  <span>Manage</span>
                </button>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="relative h-40">
              {/* Y axis labels */}
              <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[10px] text-slate-400 font-medium pr-3 py-1">
                <span>5K</span>
                <span>0</span>
                <span>3K</span>
              </div>
              {/* Bars */}
              <div className="ml-7 h-full flex items-end justify-between relative">
                {/* Zero line */}
                <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-200 z-10" />
                {BAR_DATA.map((bar, i) => (
                  <div key={i} className="flex flex-col items-center justify-center h-full" style={{ width: '4.5%' }}>
                    <div
                      className="seq-bar-up"
                      style={{ height: `${bar.up}%` }}
                    />
                    <div
                      className="seq-bar-down"
                      style={{ height: `${bar.down}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* X-axis labels */}
            <div className="ml-7 flex justify-between mt-2 text-[10px] text-slate-400 font-medium">
              <span>18 Oct</span>
              <span>25 Oct</span>
              <span>2 Nov</span>
              <span>9 Nov</span>
            </div>
          </div>

          {/* Metric Cards Row */}
          <div className="grid grid-cols-3 gap-4">
            {/* Business Account */}
            <div className="seq-card p-5 animate-fade-in-delay-2">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-[11px] font-bold text-teal-600 uppercase tracking-wider">Connected Networks</p>
                  <p className="text-[10px] text-slate-400 font-medium mt-0.5">Last 30 days</p>
                </div>
                <Users className="w-4 h-4 text-slate-300" />
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-extrabold text-slate-900">{summary.connectedAccounts}</span>
                <span className="text-xs font-bold text-teal-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-0.5" />
                  16.0%
                </span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1 font-medium">vs. 3 Last Period</p>
            </div>

            {/* Total Scheduled */}
            <div className="seq-card p-5 animate-fade-in-delay-3">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-[11px] font-bold text-teal-600 uppercase tracking-wider">Total Scheduled</p>
                  <p className="text-[10px] text-slate-400 font-medium mt-0.5">Last 30 days</p>
                </div>
                <Calendar className="w-4 h-4 text-slate-300" />
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-extrabold text-slate-900">{summary.scheduledPosts}</span>
                <span className="text-xs font-bold text-rose-500 flex items-center">
                  <TrendingDown className="w-3 h-3 mr-0.5" />
                  8.2%
                </span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1 font-medium">vs. 4 Last Period</p>
            </div>

            {/* Tax Reserve / Failed */}
            <div className="seq-card p-5 animate-fade-in-delay-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-[11px] font-bold text-teal-600 uppercase tracking-wider">Published Posts</p>
                  <p className="text-[10px] text-slate-400 font-medium mt-0.5">Last 30 days</p>
                </div>
                <CheckCircle2 className="w-4 h-4 text-slate-300" />
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-extrabold text-slate-900">{summary.successfulPosts}</span>
                <span className="text-xs font-bold text-teal-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-0.5" />
                  35.2%
                </span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1 font-medium">vs. 8 Last Period</p>
            </div>
          </div>

          {/* Recent Activity Table */}
          <div className="seq-card animate-fade-in-delay-1">
            <div className="flex items-center justify-between p-5 pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-bold text-slate-800">Recent Activity</span>
              </div>
              <div className="flex items-center space-x-2">
                <button className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 bg-white">
                  <Filter className="w-3.5 h-3.5" />
                  <span>Filter</span>
                </button>
                <button className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 bg-white">
                  <ArrowUpDown className="w-3.5 h-3.5" />
                  <span>Sort</span>
                </button>
                <button className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 bg-white">
                  <MoreHorizontal className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-4 gap-4 px-5 py-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
              <span>TYPE</span>
              <span>AMOUNT</span>
              <span>STATUS</span>
              <span>METHOD</span>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-slate-50">
              {(recentPosts.length > 0 ? recentPosts : mockActivity).map((item: any, idx) => (
                <div key={item.id || idx} className="grid grid-cols-4 gap-4 px-5 py-4 items-center hover:bg-slate-50/60 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className={`h-7 w-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                      item.status === 'Success' || item.status === 'PUBLISHED'
                        ? 'bg-teal-50 border border-teal-100'
                        : 'bg-amber-50 border border-amber-100'
                    }`}>
                      {item.status === 'Success' || item.status === 'PUBLISHED' ? (
                        <ArrowUp className="w-3 h-3 text-teal-600" />
                      ) : (
                        <ArrowUpRight className="w-3 h-3 text-amber-500 rotate-45" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">{item.name || item.baseCaption}</p>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                        {item.date || new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-900">{item.amount || `${item.destinations?.length || 4} platforms`}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{item.sub || 'Auto-scheduled'}</p>
                  </div>

                  <div>
                    <span className={
                      (item.status === 'Success' || item.status === 'PUBLISHED')
                        ? 'seq-badge-success'
                        : item.status === 'Pending' || item.status === 'SCHEDULED'
                        ? 'seq-badge-pending'
                        : 'seq-badge-failed'
                    }>
                      {item.status === 'PUBLISHED' ? 'Success' : item.status === 'SCHEDULED' ? 'Pending' : item.status}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-700">{item.method || 'Multi-Network'}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{item.sub || '4 networks'}</p>
                  </div>
                </div>
              ))}

              {recentPosts.length === 0 && mockActivity.length === 0 && (
                <div className="px-5 py-12 text-center">
                  <Video className="w-8 h-8 text-slate-200 mx-auto mb-2" />
                  <p className="text-xs text-slate-400 font-medium">No recent activity. Create your first post.</p>
                </div>
              )}
            </div>

            <div className="px-5 py-3 border-t border-slate-100">
              <Link
                href="/posts"
                className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center space-x-1"
              >
                <span>View all posts</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Income/Expense + Cards */}
        <div className="space-y-5">
          {/* Income / Success Metric */}
          <div className="seq-card p-5 animate-fade-in-delay-2">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="h-9 w-9 rounded-xl bg-teal-600 flex items-center justify-center shadow-sm shadow-teal-600/20">
                  <TrendingDown className="w-4 h-4 text-white rotate-180" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Published</p>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-lg font-extrabold text-slate-900">{summary.successfulPosts}</span>
                    <span className="text-xs font-bold text-teal-600">45.0% <ArrowUpRight className="w-3 h-3 inline" /></span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 flex items-center space-x-3">
                <div className="h-9 w-9 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center">
                  <TrendingDown className="w-4 h-4 text-rose-500" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Failed</p>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-lg font-extrabold text-slate-900">{summary.failedPosts}</span>
                    <span className="text-xs font-bold text-rose-500">12.5% <TrendingDown className="w-3 h-3 inline" /></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* My Channels Card (Sequence "My Cards" style) */}
          <div className="seq-card p-5 animate-fade-in-delay-3">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Link2 className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-bold text-slate-800">My Channels</span>
              </div>
              <Link href="/accounts" className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center">
                See All
                <ArrowUpRight className="w-3 h-3 ml-0.5" />
              </Link>
            </div>

            {/* Teal Channel Card (Sequence VISA card style) */}
            <div className="rounded-2xl bg-gradient-to-br from-teal-700 to-teal-500 p-5 text-white mb-3 shadow-md shadow-teal-600/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -translate-y-1/3 translate-x-1/3" />
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-extrabold tracking-widest opacity-80">TIKTOK</span>
                <span className="text-[10px] font-bold opacity-60">ACTIVE</span>
              </div>
              <div className="text-[10px] font-mono opacity-70 mb-4">**** **** **** 2104</div>
              <div className="text-xl font-extrabold">@creator_tt</div>
              <div className="text-xs opacity-70 font-medium mt-1">TikTok Gaming Channel</div>
            </div>

            {/* Platform List */}
            <div className="space-y-2">
              {[
                { name: 'Instagram Reels', color: '#e1306c', user: '@creator_ig', status: 'Active' },
                { name: 'Facebook Page', color: '#1877f2', user: '@creator_fb', status: 'Active' },
                { name: 'YouTube Shorts', color: '#ff0000', user: '@creator_yt', status: 'Active' },
              ].map((ch) => (
                <div key={ch.name} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center space-x-2.5">
                    <div className="h-7 w-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${ch.color}15` }}>
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ch.color }} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">{ch.name}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{ch.user}</p>
                    </div>
                  </div>
                  <span className="seq-badge-success">{ch.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Icon needed inside component
function Settings2({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function Link2({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
  );
}
