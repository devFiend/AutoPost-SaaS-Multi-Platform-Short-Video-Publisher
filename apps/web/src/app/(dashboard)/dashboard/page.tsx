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

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Publisher Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">Overview of your connected channels, queue, and publishing activity</p>
        </div>
        <Link
          href="/create"
          className="gradient-button px-6 py-3 rounded-xl text-sm font-semibold text-white flex items-center space-x-2 shadow-lg shadow-indigo-500/25 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Video Post</span>
        </Link>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="glass-card p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider">Connected Accounts</span>
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{summary.connectedAccounts}</div>
          <div className="text-xs text-slate-400 mt-2">TikTok, IG, FB, YouTube</div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider">Scheduled Posts</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{summary.scheduledPosts}</div>
          <div className="text-xs text-purple-400 mt-2">Queued for delivery</div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Published</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{summary.successfulPosts}</div>
          <div className="text-xs text-emerald-400 mt-2">{summary.successRate}% Success Rate</div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider">Failed Jobs</span>
            <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{summary.failedPosts}</div>
          <div className="text-xs text-rose-400 mt-2">Available for retry</div>
        </div>
      </div>

      {/* Social Network Channels Overview */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800">
        <h2 className="text-lg font-bold text-white mb-4">Channel Status</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="h-3 w-3 rounded-full bg-[#ff0050]" />
              <span className="text-sm font-semibold text-white">TikTok</span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">Active</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="h-3 w-3 rounded-full bg-[#e1306c]" />
              <span className="text-sm font-semibold text-white">Instagram</span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">Active</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="h-3 w-3 rounded-full bg-[#1877f2]" />
              <span className="text-sm font-semibold text-white">Facebook</span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">Active</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="h-3 w-3 rounded-full bg-[#ff0000]" />
              <span className="text-sm font-semibold text-white">YouTube</span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">Active</span>
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-white">Recent Publishing Activity</h2>
          <Link href="/posts" className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center space-x-1">
            <span>View All Posts</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {recentPosts.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <Video className="w-12 h-12 mx-auto mb-3 text-slate-600" />
            <p className="text-sm">No recent posts found. Create your first post!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <div key={post.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 flex-shrink-0">
                    <Video className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm line-clamp-1">{post.baseCaption}</div>
                    <div className="text-xs text-slate-500 mt-1 flex items-center space-x-2">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{post.destinations?.length || 0} Platforms</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      post.status === 'PUBLISHED'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : post.status === 'SCHEDULED'
                        ? 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}
                  >
                    {post.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
