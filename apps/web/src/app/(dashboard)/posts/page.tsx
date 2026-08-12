'use client';

import { useEffect, useState } from 'react';
import {
  Video,
  Clock,
  RotateCcw,
  ExternalLink,
  Filter,
  CheckCircle2,
  AlertCircle,
  PlayCircle,
} from 'lucide-react';
import { fetchApi } from '@/lib/api';

export default function PostsHistoryPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [platformFilter, setPlatformFilter] = useState<string>('ALL');
  const [retryingId, setRetryingId] = useState<string | null>(null);

  const loadPosts = () => {
    let query = '/posts?';
    if (statusFilter !== 'ALL') query += `status=${statusFilter}&`;
    if (platformFilter !== 'ALL') query += `platform=${platformFilter}&`;

    fetchApi<any[]>(query)
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => {
        // Fallback mock for dev
        setPosts([
          {
            id: 'p1',
            baseCaption: 'Insane gameplay clutch moment #efootball #shorts',
            status: 'PUBLISHED',
            createdAt: new Date().toISOString(),
            destinations: [
              { id: 'd1', platform: 'TIKTOK', status: 'SUCCEEDED', providerPostUrl: 'https://tiktok.com/@creator/video/1' },
              { id: 'd2', platform: 'INSTAGRAM', status: 'SUCCEEDED', providerPostUrl: 'https://instagram.com/reel/2' },
              { id: 'd3', platform: 'FACEBOOK', status: 'SUCCEEDED', providerPostUrl: 'https://facebook.com/reel/3' },
              { id: 'd4', platform: 'YOUTUBE', status: 'SUCCEEDED', providerPostUrl: 'https://youtube.com/shorts/4' },
            ],
          },
          {
            id: 'p2',
            baseCaption: 'Top 5 tips for content creators #creator #viral',
            status: 'PARTIAL',
            createdAt: new Date(Date.now() - 3600000).toISOString(),
            destinations: [
              { id: 'd5', platform: 'TIKTOK', status: 'SUCCEEDED', providerPostUrl: 'https://tiktok.com/@creator/video/5' },
              { id: 'd6', platform: 'INSTAGRAM', status: 'SUCCEEDED', providerPostUrl: 'https://instagram.com/reel/6' },
              { id: 'd7', platform: 'FACEBOOK', status: 'FAILED', errorMessage: 'Page access token expired' },
              { id: 'd8', platform: 'YOUTUBE', status: 'SUCCEEDED', providerPostUrl: 'https://youtube.com/shorts/8' },
            ],
          },
        ]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadPosts();
  }, [statusFilter, platformFilter]);

  const handleRetryDestination = async (destinationId: string) => {
    setRetryingId(destinationId);
    try {
      await fetchApi(`/post-destinations/${destinationId}/retry`, { method: 'POST' });
      alert('Retry job queued successfully!');
      loadPosts();
    } catch (err: any) {
      alert(`Retry error: ${err.message}`);
    } finally {
      setRetryingId(null);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Post History &amp; Status</h1>
        <p className="text-slate-400 text-sm mt-1">Track destination status, view published URLs, and retry failed posts</p>
      </div>

      {/* Filter Bar */}
      <div className="glass-card p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-2 text-sm font-semibold text-slate-300">
          <Filter className="w-4 h-4 text-indigo-400" />
          <span>Filters:</span>
        </div>

        <div className="flex items-center space-x-4">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#0d1322] border border-slate-700/80 rounded-lg px-3 py-2 text-xs font-semibold text-white focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="PUBLISHED">Published</option>
            <option value="SCHEDULED">Scheduled</option>
            <option value="PARTIAL">Partial</option>
            <option value="FAILED">Failed</option>
          </select>

          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="bg-[#0d1322] border border-slate-700/80 rounded-lg px-3 py-2 text-xs font-semibold text-white focus:outline-none"
          >
            <option value="ALL">All Platforms</option>
            <option value="TIKTOK">TikTok</option>
            <option value="INSTAGRAM">Instagram</option>
            <option value="FACEBOOK">Facebook</option>
            <option value="YOUTUBE">YouTube</option>
          </select>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post.id} className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white line-clamp-1">{post.baseCaption}</h3>
                  <div className="text-xs text-slate-500 flex items-center space-x-2 mt-0.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{new Date(post.createdAt).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold border self-start sm:self-auto ${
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

            {/* Platform Destinations Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {post.destinations?.map((dest: any) => (
                <div key={dest.id} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300">{dest.platform}</span>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                        dest.status === 'SUCCEEDED'
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : dest.status === 'FAILED'
                          ? 'bg-rose-500/10 text-rose-400'
                          : 'bg-amber-500/10 text-amber-400'
                      }`}
                    >
                      {dest.status}
                    </span>
                  </div>

                  {dest.status === 'SUCCEEDED' && dest.providerPostUrl && (
                    <a
                      href={dest.providerPostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-indigo-400 hover:underline flex items-center space-x-1"
                    >
                      <span>View Live Post</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}

                  {dest.status === 'FAILED' && (
                    <div className="space-y-2">
                      <div className="text-[11px] text-rose-400 line-clamp-2">{dest.errorMessage || 'Publishing error'}</div>
                      <button
                        onClick={() => handleRetryDestination(dest.id)}
                        disabled={retryingId === dest.id}
                        className="w-full py-1.5 px-3 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold flex items-center justify-center space-x-1 transition-colors"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{retryingId === dest.id ? 'Queuing Retry...' : 'Retry Post'}</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
