'use client';

import { useEffect, useState } from 'react';
import {
  Video,
  Clock,
  RotateCcw,
  ExternalLink,
  Filter,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  Clock3,
  ChevronDown,
  Search,
} from 'lucide-react';
import { fetchApi } from '@/lib/api';

const PROVIDER_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  TIKTOK:    { label: 'TikTok',    color: '#ff0050', bg: '#fff0f3' },
  INSTAGRAM: { label: 'Instagram', color: '#e1306c', bg: '#fff0f5' },
  FACEBOOK:  { label: 'Facebook',  color: '#1877f2', bg: '#f0f5ff' },
  YOUTUBE:   { label: 'YouTube',   color: '#ff0000', bg: '#fff0f0' },
};

export default function PostsHistoryPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [platformFilter, setPlatformFilter] = useState<string>('ALL');
  const [retryingId, setRetryingId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const loadPosts = () => {
    let query = '/posts?';
    if (statusFilter !== 'ALL') query += `status=${statusFilter}&`;
    if (platformFilter !== 'ALL') query += `platform=${platformFilter}&`;

    fetchApi<any[]>(query)
      .then((data) => { setPosts(data); setLoading(false); })
      .catch(() => {
        setPosts([
          {
            id: 'p1',
            baseCaption: 'Insane gameplay clutch moment #efootball #shorts',
            status: 'PUBLISHED',
            createdAt: new Date().toISOString(),
            destinations: [
              { id: 'd1', platform: 'TIKTOK',    status: 'SUCCEEDED', providerPostUrl: 'https://tiktok.com/@creator/video/1' },
              { id: 'd2', platform: 'INSTAGRAM', status: 'SUCCEEDED', providerPostUrl: 'https://instagram.com/reel/2' },
              { id: 'd3', platform: 'FACEBOOK',  status: 'SUCCEEDED', providerPostUrl: 'https://facebook.com/reel/3' },
              { id: 'd4', platform: 'YOUTUBE',   status: 'SUCCEEDED', providerPostUrl: 'https://youtube.com/shorts/4' },
            ],
          },
          {
            id: 'p2',
            baseCaption: 'Top 5 tips for content creators #creator #viral',
            status: 'PARTIAL',
            createdAt: new Date(Date.now() - 3600000).toISOString(),
            destinations: [
              { id: 'd5', platform: 'TIKTOK',    status: 'SUCCEEDED', providerPostUrl: 'https://tiktok.com/@creator/video/5' },
              { id: 'd6', platform: 'INSTAGRAM', status: 'SUCCEEDED', providerPostUrl: 'https://instagram.com/reel/6' },
              { id: 'd7', platform: 'FACEBOOK',  status: 'FAILED',    errorMessage: 'Page access token expired' },
              { id: 'd8', platform: 'YOUTUBE',   status: 'SUCCEEDED', providerPostUrl: 'https://youtube.com/shorts/8' },
            ],
          },
        ]);
        setLoading(false);
      });
  };

  useEffect(() => { loadPosts(); }, [statusFilter, platformFilter]);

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

  const statusIcon = (status: string) => {
    if (status === 'PUBLISHED' || status === 'SUCCEEDED')
      return <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />;
    if (status === 'FAILED')
      return <XCircle className="w-3.5 h-3.5 text-rose-500" />;
    return <Clock3 className="w-3.5 h-3.5 text-amber-500" />;
  };

  const statusBadge = (status: string) => {
    if (status === 'PUBLISHED') return <span className="seq-badge-success">Published</span>;
    if (status === 'SCHEDULED') return <span className="seq-badge-scheduled">Scheduled</span>;
    if (status === 'PARTIAL')   return <span className="seq-badge-pending">Partial</span>;
    return <span className="seq-badge-failed">Failed</span>;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Post History</h1>
          <p className="text-sm text-slate-500 font-medium mt-0.5">Track destination status, view published URLs, and retry failed posts</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <input
              type="text"
              placeholder="Search posts…"
              className="pl-8 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 placeholder-slate-400 focus:outline-none focus:border-teal-500 w-48 shadow-sm"
            />
            <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
          </div>
          <button className="flex items-center space-x-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-sm">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="seq-card p-4 flex items-center space-x-4 animate-fade-in">
        <div className="flex items-center space-x-2 text-xs font-bold text-slate-500">
          <Filter className="w-3.5 h-3.5 text-teal-500" />
          <span>Filter by:</span>
        </div>
        <div className="flex items-center space-x-2 flex-wrap gap-2">
          {['ALL', 'PUBLISHED', 'SCHEDULED', 'PARTIAL', 'FAILED'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                statusFilter === s
                  ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/20'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {s === 'ALL' ? 'All Status' : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}

          <div className="h-5 w-px bg-slate-200 mx-1" />

          {['ALL', 'TIKTOK', 'INSTAGRAM', 'FACEBOOK', 'YOUTUBE'].map((p) => (
            <button
              key={p}
              onClick={() => setPlatformFilter(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                platformFilter === p
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {p === 'ALL' ? 'All Platforms' : PROVIDER_CONFIG[p]?.label || p}
            </button>
          ))}
        </div>
      </div>

      {/* Posts Table */}
      <div className="seq-card animate-fade-in-delay-1">
        {/* Table Header */}
        <div className="grid grid-cols-4 gap-4 px-6 py-3 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          <span>POST</span>
          <span>DATE</span>
          <span>STATUS</span>
          <span>DESTINATIONS</span>
        </div>

        <div className="divide-y divide-slate-50">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="grid grid-cols-4 gap-4 px-6 py-4 items-center">
                <div className="flex items-center space-x-3">
                  <div className="h-9 w-9 shimmer rounded-xl" />
                  <div className="space-y-1.5"><div className="h-3 w-36 shimmer rounded" /><div className="h-2.5 w-24 shimmer rounded" /></div>
                </div>
                <div className="h-3 w-24 shimmer rounded" />
                <div className="h-5 w-20 shimmer rounded-full" />
                <div className="flex space-x-1.5">
                  {[...Array(4)].map((_, j) => <div key={j} className="h-5 w-16 shimmer rounded-lg" />)}
                </div>
              </div>
            ))
          ) : posts.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <Video className="w-9 h-9 text-slate-200 mx-auto mb-3" />
              <p className="text-xs font-bold text-slate-400">No posts found</p>
              <p className="text-[11px] text-slate-300 mt-0.5">Create your first post to see it here.</p>
            </div>
          ) : (
            posts.map((post) => (
              <>
                <div
                  key={post.id}
                  onClick={() => setExpandedId(expandedId === post.id ? null : post.id)}
                  className="grid grid-cols-4 gap-4 px-6 py-4 items-center hover:bg-slate-50/60 cursor-pointer transition-colors"
                >
                  {/* Post */}
                  <div className="flex items-center space-x-3">
                    <div className="h-9 w-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center flex-shrink-0">
                      <Video className="w-4 h-4 text-teal-600" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 line-clamp-1">{post.baseCaption}</p>
                      <p className="text-[10px] text-slate-400 font-medium">
                        {post.destinations?.length || 0} destination{post.destinations?.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>

                  {/* Date */}
                  <div>
                    <p className="text-xs font-semibold text-slate-700">
                      {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                    <p className="text-[10px] text-slate-400 font-medium flex items-center space-x-1 mt-0.5">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(post.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                    </p>
                  </div>

                  {/* Status */}
                  <div className="flex items-center space-x-2">
                    {statusBadge(post.status)}
                  </div>

                  {/* Destinations preview */}
                  <div className="flex items-center space-x-1.5">
                    {post.destinations?.slice(0, 4).map((dest: any) => {
                      const cfg = PROVIDER_CONFIG[dest.platform];
                      return (
                        <div
                          key={dest.id}
                          className="h-6 px-2 rounded-lg flex items-center space-x-1 text-[10px] font-bold"
                          style={{ backgroundColor: cfg?.bg || '#f1f5f9', color: cfg?.color || '#64748b' }}
                          title={dest.platform}
                        >
                          {statusIcon(dest.status)}
                          <span>{cfg?.label || dest.platform}</span>
                        </div>
                      );
                    })}
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-slate-400 transition-transform ml-auto ${expandedId === post.id ? 'rotate-180' : ''}`}
                    />
                  </div>
                </div>

                {/* Expandable Row: Destination Detail */}
                {expandedId === post.id && (
                  <div key={`${post.id}-expanded`} className="px-6 pb-5 pt-2 bg-slate-50/80 border-b border-slate-100">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {post.destinations?.map((dest: any) => {
                        const cfg = PROVIDER_CONFIG[dest.platform] || { label: dest.platform, color: '#64748b', bg: '#f8fafc' };
                        return (
                          <div
                            key={dest.id}
                            className="p-3.5 rounded-xl bg-white border border-slate-200 flex flex-col space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cfg.color }} />
                                <span className="text-xs font-bold text-slate-800">{cfg.label}</span>
                              </div>
                              {dest.status === 'SUCCEEDED' ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                              ) : dest.status === 'FAILED' ? (
                                <XCircle className="w-3.5 h-3.5 text-rose-500" />
                              ) : (
                                <Clock3 className="w-3.5 h-3.5 text-amber-500" />
                              )}
                            </div>

                            {dest.status === 'SUCCEEDED' && dest.providerPostUrl && (
                              <a
                                href={dest.providerPostUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[10px] font-bold text-teal-600 hover:text-teal-700 flex items-center space-x-1"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <ExternalLink className="w-3 h-3" />
                                <span>View Live Post</span>
                              </a>
                            )}

                            {dest.status === 'FAILED' && (
                              <div className="space-y-1.5">
                                <p className="text-[10px] text-rose-500 font-medium leading-tight">{dest.errorMessage || 'Publishing failed'}</p>
                                <button
                                  onClick={(e) => { e.stopPropagation(); handleRetryDestination(dest.id); }}
                                  disabled={retryingId === dest.id}
                                  className="w-full flex items-center justify-center space-x-1 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-[10px] font-bold transition-colors"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                  <span>{retryingId === dest.id ? 'Queuing…' : 'Retry'}</span>
                                </button>
                              </div>
                            )}

                            {dest.status !== 'SUCCEEDED' && dest.status !== 'FAILED' && (
                              <span className="text-[10px] text-amber-500 font-medium">Processing…</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
