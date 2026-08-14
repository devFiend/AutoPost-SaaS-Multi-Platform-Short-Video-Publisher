'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Upload,
  Video,
  CheckCircle2,
  Calendar,
  Send,
  Hash,
  AlertCircle,
  X,
  Sparkles,
  Clock,
  ChevronDown,
  Plus,
  Globe,
} from 'lucide-react';
import { fetchApi } from '@/lib/api';

interface SocialAccount {
  id: string;
  provider: 'TIKTOK' | 'INSTAGRAM' | 'FACEBOOK' | 'YOUTUBE';
  displayName: string;
  username: string | null;
  status: string;
}

const PROVIDER_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  TIKTOK:    { label: 'TikTok',    color: '#ff0050', bg: '#fff0f3' },
  INSTAGRAM: { label: 'Instagram', color: '#e1306c', bg: '#fff0f5' },
  FACEBOOK:  { label: 'Facebook',  color: '#1877f2', bg: '#f0f5ff' },
  YOUTUBE:   { label: 'YouTube',   color: '#ff0000', bg: '#fff0f0' },
};

export default function CreatePostPage() {
  const router = useRouter();

  const [selectedFile, setSelectedFile]   = useState<File | null>(null);
  const [mediaId, setMediaId]             = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [uploading, setUploading]         = useState<boolean>(false);
  const [mediaReady, setMediaReady]       = useState<boolean>(false);

  const [accounts, setAccounts]                = useState<SocialAccount[]>([]);
  const [selectedAccountIds, setSelectedAccountIds] = useState<string[]>([]);

  const [baseCaption, setBaseCaption]   = useState('');
  const [customCaptions, setCustomCaptions] = useState<Record<string, string>>({});
  const [customTitles, setCustomTitles]     = useState<Record<string, string>>({});
  const [hashtags, setHashtags]         = useState<string>('efootball, gaming, viral');

  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduledAt, setScheduledAt] = useState('');
  const [timezone, setTimezone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [showOverrides, setShowOverrides] = useState(false);

  useEffect(() => {
    fetchApi<SocialAccount[]>('/social-accounts')
      .then((data) => {
        setAccounts(data);
        if (data.length > 0) setSelectedAccountIds(data.map((a) => a.id));
      })
      .catch(() => {
        const mocked = [
          { id: 'acc_tt', provider: 'TIKTOK'    as const, displayName: 'TikTok Gaming',           username: '@creator_tt', status: 'ACTIVE' },
          { id: 'acc_ig', provider: 'INSTAGRAM'  as const, displayName: 'IG Reels Account',         username: '@creator_ig', status: 'ACTIVE' },
          { id: 'acc_fb', provider: 'FACEBOOK'   as const, displayName: 'Official Facebook Page',   username: '@creator_fb', status: 'ACTIVE' },
          { id: 'acc_yt', provider: 'YOUTUBE'    as const, displayName: 'YouTube Shorts Channel',   username: '@creator_yt', status: 'ACTIVE' },
        ];
        setAccounts(mocked);
        setSelectedAccountIds(mocked.map((a) => a.id));
      });
  }, []);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    setUploading(true);
    setUploadProgress(10);
    setError(null);
    try {
      const session = await fetchApi<{ mediaId: string; uploadUrl: string }>('/media/upload-session', {
        method: 'POST',
        body: JSON.stringify({ fileName: file.name, mimeType: file.type || 'video/mp4', fileSize: file.size }),
      });
      setUploadProgress(50);
      setMediaId(session.mediaId);
      if (session.uploadUrl.includes('/media/upload-direct')) {
        await fetch(session.uploadUrl, { method: 'POST', body: file });
      }
      setUploadProgress(80);
      await fetchApi(`/media/${session.mediaId}/complete`, { method: 'POST' });
      setUploadProgress(100);
      setMediaReady(true);
    } catch (err: any) {
      setError(err.message || 'Failed to upload video asset.');
    } finally {
      setUploading(false);
    }
  };

  const toggleAccount = (id: string) => {
    setSelectedAccountIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mediaId) { setError('Please upload a video file before publishing.'); return; }
    if (selectedAccountIds.length === 0) { setError('Please select at least one social destination account.'); return; }
    setSubmitting(true);
    setError(null);
    const parsedHashtags = hashtags.split(',').map((t) => t.trim().replace(/^#/, '')).filter(Boolean);
    const destinations = selectedAccountIds.map((accId) => ({
      socialAccountId: accId,
      caption: customCaptions[accId] || baseCaption,
      title: customTitles[accId] || undefined,
      hashtags: parsedHashtags,
    }));
    try {
      await fetchApi('/posts', {
        method: 'POST',
        body: JSON.stringify({
          mediaId,
          baseCaption,
          scheduledAt: isScheduled && scheduledAt ? new Date(scheduledAt).toISOString() : null,
          timezone,
          destinations,
        }),
      });
      router.push('/posts');
    } catch (err: any) {
      setError(err.message || 'Failed to create post.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Create & Distribute</h1>
        <p className="text-sm text-slate-500 font-medium mt-0.5">Upload once, customize captions, and publish across all networks simultaneously</p>
      </div>

      {error && (
        <div className="flex items-start space-x-3 p-4 rounded-2xl bg-rose-50 border border-rose-200">
          <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-rose-700">Error</p>
            <p className="text-xs text-rose-600 mt-0.5 font-medium">{error}</p>
          </div>
          <button onClick={() => setError(null)} className="ml-auto text-rose-400 hover:text-rose-600">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-3 gap-6">
          {/* ── Left 2 cols: Steps ── */}
          <div className="col-span-2 space-y-5">
            {/* Step 1: Upload */}
            <div className="seq-card p-6 animate-fade-in">
              <div className="flex items-center space-x-2 mb-5">
                <div className="h-6 w-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-[10px] font-extrabold">1</div>
                <h2 className="text-sm font-bold text-slate-900">Upload Video Asset</h2>
                {mediaReady && <span className="ml-auto seq-badge-success flex items-center space-x-1"><CheckCircle2 className="w-3 h-3" /><span>Ready</span></span>}
              </div>

              {!selectedFile ? (
                <label className="block border-2 border-dashed border-slate-200 rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-teal-400 hover:bg-teal-50/30 transition-all text-center group">
                  <div className="h-14 w-14 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center mb-4 group-hover:bg-teal-100 transition-colors">
                    <Upload className="w-6 h-6 text-teal-600" />
                  </div>
                  <p className="text-sm font-bold text-slate-800">Drop video here or click to upload</p>
                  <p className="text-xs text-slate-400 font-medium mt-1">MP4, MOV, or WEBM — up to 500 MB</p>
                  <p className="text-[10px] text-slate-300 font-medium mt-1">Vertical 9:16 recommended for Reels &amp; Shorts</p>
                  <input type="file" accept="video/*" onChange={handleFileSelect} className="hidden" />
                </label>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="h-10 w-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center flex-shrink-0">
                      <Video className="w-5 h-5 text-teal-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{selectedFile.name}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{(selectedFile.size / (1024 * 1024)).toFixed(1)} MB</p>
                    </div>
                    {uploading && (
                      <span className="text-xs text-teal-600 font-bold">{uploadProgress}%</span>
                    )}
                    {mediaReady && !uploading && (
                      <CheckCircle2 className="w-5 h-5 text-teal-600" />
                    )}
                  </div>
                  {uploading && (
                    <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                      <div className="seq-progress-bar h-full" style={{ width: `${uploadProgress}%` }} />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Step 2: Select Channels */}
            <div className="seq-card p-6 animate-fade-in-delay-1">
              <div className="flex items-center space-x-2 mb-5">
                <div className="h-6 w-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-[10px] font-extrabold">2</div>
                <h2 className="text-sm font-bold text-slate-900">Destination Channels</h2>
                <span className="ml-auto text-[10px] font-bold text-teal-600">{selectedAccountIds.length}/{accounts.length} selected</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {accounts.map((acc) => {
                  const isSelected = selectedAccountIds.includes(acc.id);
                  const cfg = PROVIDER_CONFIG[acc.provider];
                  return (
                    <div
                      key={acc.id}
                      onClick={() => toggleAccount(acc.id)}
                      className={`relative flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all select-none ${
                        isSelected
                          ? 'border-teal-500 bg-teal-50'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="h-9 w-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: cfg?.bg || '#f1f5f9' }}>
                        <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: cfg?.color || '#64748b' }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{acc.displayName}</p>
                        <p className="text-[10px] text-slate-400 font-medium">{acc.provider}</p>
                      </div>
                      <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                        isSelected ? 'border-teal-500 bg-teal-500' : 'border-slate-300 bg-white'
                      }`}>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Caption & Hashtags */}
            <div className="seq-card p-6 animate-fade-in-delay-2">
              <div className="flex items-center space-x-2 mb-5">
                <div className="h-6 w-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-[10px] font-extrabold">3</div>
                <h2 className="text-sm font-bold text-slate-900">Compose Caption & Hashtags</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Base Caption</label>
                  <textarea
                    rows={3}
                    required
                    value={baseCaption}
                    onChange={(e) => setBaseCaption(e.target.value)}
                    placeholder="Check out this gameplay clip! #shorts"
                    className="seq-input resize-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center space-x-1">
                    <Hash className="w-3.5 h-3.5 text-teal-500" />
                    <span>Hashtags (comma-separated)</span>
                  </label>
                  <input
                    type="text"
                    value={hashtags}
                    onChange={(e) => setHashtags(e.target.value)}
                    placeholder="efootball, gaming, viral"
                    className="seq-input"
                  />
                </div>

                {/* Per-platform overrides toggle */}
                {selectedAccountIds.length > 0 && (
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowOverrides(!showOverrides)}
                      className="flex items-center space-x-2 text-xs font-bold text-teal-600 hover:text-teal-700"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Platform-specific overrides</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showOverrides ? 'rotate-180' : ''}`} />
                    </button>

                    {showOverrides && (
                      <div className="mt-3 space-y-3">
                        {selectedAccountIds.map((accId) => {
                          const acc = accounts.find((a) => a.id === accId);
                          if (!acc) return null;
                          const cfg = PROVIDER_CONFIG[acc.provider];
                          return (
                            <div key={accId} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                              <div className="flex items-center space-x-2">
                                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: cfg?.color || '#64748b' }} />
                                <span className="text-xs font-bold text-slate-700">{acc.displayName}</span>
                              </div>
                              {acc.provider === 'YOUTUBE' && (
                                <input
                                  type="text"
                                  value={customTitles[accId] || ''}
                                  onChange={(e) => setCustomTitles({ ...customTitles, [accId]: e.target.value })}
                                  placeholder="Video Title (YouTube Shorts)"
                                  className="seq-input text-xs"
                                />
                              )}
                              <textarea
                                rows={2}
                                value={customCaptions[accId] || ''}
                                onChange={(e) => setCustomCaptions({ ...customCaptions, [accId]: e.target.value })}
                                placeholder={`Custom caption for ${acc.provider} (overrides base caption)`}
                                className="seq-input text-xs resize-none"
                              />
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ── Right column: Preview + Delivery ── */}
          <div className="space-y-5">
            {/* Live Preview */}
            <div className="seq-card p-5 animate-fade-in-delay-1">
              <div className="flex items-center space-x-2 mb-4">
                <Video className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-bold text-slate-900">Live Preview</span>
              </div>
              <div className="aspect-[9/16] w-full max-w-[180px] mx-auto bg-gradient-to-b from-slate-900 to-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between p-4 relative shadow-xl border border-slate-200">
                {/* Watermark grid */}
                <div className="absolute inset-0 opacity-5">
                  <div className="w-full h-full bg-grid-pattern" />
                </div>
                <div className="flex items-center space-x-1.5 z-10">
                  <div className="h-5 w-5 rounded-full bg-teal-600 flex items-center justify-center">
                    <Video className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-[9px] font-bold text-white/70">9:16 Preview</span>
                </div>
                <div className="space-y-1.5 z-10">
                  <div className="text-[10px] font-bold text-white line-clamp-3">
                    {baseCaption || <span className="text-white/30">Your caption will appear here…</span>}
                  </div>
                  <div className="text-[9px] text-teal-400 flex flex-wrap gap-0.5">
                    {hashtags.split(',').slice(0, 5).map((t, i) => (
                      <span key={i}>#{t.trim().replace(/^#/, '')}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Platform pills */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedAccountIds.map((accId) => {
                  const acc = accounts.find((a) => a.id === accId);
                  if (!acc) return null;
                  const cfg = PROVIDER_CONFIG[acc.provider];
                  return (
                    <span
                      key={accId}
                      className="flex items-center space-x-1 text-[9px] font-bold px-2 py-1 rounded-full"
                      style={{ backgroundColor: cfg?.bg || '#f1f5f9', color: cfg?.color || '#64748b' }}
                    >
                      <Globe className="w-2.5 h-2.5" />
                      <span>{cfg?.label || acc.provider}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Delivery Settings */}
            <div className="seq-card p-5 animate-fade-in-delay-2">
              <div className="flex items-center space-x-2 mb-4">
                <Clock className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-bold text-slate-900">Delivery Settings</span>
              </div>

              {/* Toggle */}
              <div
                onClick={() => setIsScheduled(!isScheduled)}
                className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all mb-4 ${
                  isScheduled ? 'border-teal-400 bg-teal-50' : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Calendar className="w-4 h-4 text-teal-500" />
                  <span className="text-xs font-bold text-slate-800">Schedule for later</span>
                </div>
                <div className={`w-9 h-5 rounded-full transition-colors relative ${isScheduled ? 'bg-teal-600' : 'bg-slate-200'}`}>
                  <div className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${isScheduled ? 'translate-x-[18px]' : 'translate-x-0.5'}`} />
                </div>
              </div>

              {isScheduled && (
                <div className="space-y-3 mb-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Publish Date & Time</label>
                    <input
                      type="datetime-local"
                      value={scheduledAt}
                      onChange={(e) => setScheduledAt(e.target.value)}
                      className="seq-input text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Timezone</label>
                    <input
                      type="text"
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="seq-input text-xs"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="seq-btn-primary w-full py-3.5 px-4 text-sm font-bold flex items-center justify-center space-x-2 disabled:opacity-60"
              >
                {submitting ? (
                  <><div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /><span>Processing…</span></>
                ) : isScheduled ? (
                  <><Calendar className="w-4 h-4" /><span>Schedule Post</span></>
                ) : (
                  <><Send className="w-4 h-4" /><span>Publish Now</span></>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
