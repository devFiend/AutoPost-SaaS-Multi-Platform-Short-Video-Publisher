'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Upload,
  Video,
  CheckCircle2,
  Calendar,
  Send,
  Sparkles,
  AlertCircle,
  Hash,
} from 'lucide-react';
import { fetchApi } from '@/lib/api';

interface SocialAccount {
  id: string;
  provider: 'TIKTOK' | 'INSTAGRAM' | 'FACEBOOK' | 'YOUTUBE';
  displayName: string;
  username: string | null;
  status: string;
}

export default function CreatePostPage() {
  const router = useRouter();

  // Media state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [mediaId, setMediaId] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [uploading, setUploading] = useState<boolean>(false);
  const [mediaReady, setMediaReady] = useState<boolean>(false);

  // Social Accounts state
  const [accounts, setAccounts] = useState<SocialAccount[]>([]);
  const [selectedAccountIds, setSelectedAccountIds] = useState<string[]>([]);

  // Composer state
  const [baseCaption, setBaseCaption] = useState('');
  const [customCaptions, setCustomCaptions] = useState<Record<string, string>>({});
  const [customTitles, setCustomTitles] = useState<Record<string, string>>({});
  const [hashtags, setHashtags] = useState<string>('efootball, gaming, viral');

  // Scheduling state
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduledAt, setScheduledAt] = useState('');
  const [timezone, setTimezone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchApi<SocialAccount[]>('/social-accounts')
      .then((data) => {
        setAccounts(data);
        if (data.length > 0) {
          setSelectedAccountIds(data.map((a) => a.id));
        }
      })
      .catch(() => {
        // Mock fallback for UI preview
        setAccounts([
          { id: 'acc_tt', provider: 'TIKTOK', displayName: 'TikTok Gaming', username: '@creator_tt', status: 'ACTIVE' },
          { id: 'acc_ig', provider: 'INSTAGRAM', displayName: 'IG Reels Account', username: '@creator_ig', status: 'ACTIVE' },
          { id: 'acc_fb', provider: 'FACEBOOK', displayName: 'Official Facebook Page', username: '@creator_fb', status: 'ACTIVE' },
          { id: 'acc_yt', provider: 'YOUTUBE', displayName: 'YouTube Shorts Channel', username: '@creator_yt', status: 'ACTIVE' },
        ]);
        setSelectedAccountIds(['acc_tt', 'acc_ig', 'acc_fb', 'acc_yt']);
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
      // 1. Request upload session
      const session = await fetchApi<{ mediaId: string; uploadUrl: string }>('/media/upload-session', {
        method: 'POST',
        body: JSON.stringify({
          fileName: file.name,
          mimeType: file.type || 'video/mp4',
          fileSize: file.size,
        }),
      });

      setUploadProgress(50);
      setMediaId(session.mediaId);

      // 2. Direct upload file to storage
      if (session.uploadUrl.includes('/media/upload-direct')) {
        await fetch(session.uploadUrl, {
          method: 'POST',
          body: file,
        });
      }

      setUploadProgress(80);

      // 3. Confirm complete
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
    if (selectedAccountIds.includes(id)) {
      setSelectedAccountIds(selectedAccountIds.filter((accId) => accId !== id));
    } else {
      setSelectedAccountIds([...selectedAccountIds, id]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mediaId) {
      setError('Please upload a video file before publishing.');
      return;
    }

    if (selectedAccountIds.length === 0) {
      setError('Please select at least one social destination account.');
      return;
    }

    setSubmitting(true);
    setError(null);

    const parsedHashtags = hashtags
      .split(',')
      .map((tag) => tag.trim().replace(/^#/, ''))
      .filter(Boolean);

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
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Create &amp; Distribute Post</h1>
        <p className="text-slate-400 text-sm mt-1">Upload once, customize captions, and schedule across all networks</p>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center space-x-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Media Upload & Composer Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Step 1: Media Uploader */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <Video className="w-5 h-5 text-indigo-400" />
              <span>1. Upload Video Asset</span>
            </h2>

            {!selectedFile ? (
              <label className="border-2 border-dashed border-slate-700/80 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500/50 hover:bg-slate-900/40 transition-all text-center">
                <div className="h-12 w-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-3">
                  <Upload className="w-6 h-6" />
                </div>
                <span className="text-sm font-semibold text-white">Click to upload short video</span>
                <span className="text-xs text-slate-500 mt-1">MP4, MOV, or WEBM up to 500MB (vertical 9:16 recommended)</span>
                <input type="file" accept="video/*" onChange={handleFileSelect} className="hidden" />
              </label>
            ) : (
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0">
                    <Video className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{selectedFile.name}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{(selectedFile.size / (1024 * 1024)).toFixed(1)} MB</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  {uploading ? (
                    <span className="text-xs text-indigo-400 font-semibold">Uploading {uploadProgress}%</span>
                  ) : mediaReady ? (
                    <span className="flex items-center space-x-1 text-emerald-400 text-xs font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Ready</span>
                    </span>
                  ) : null}
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Target Social Accounts */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <span>2. Select Destination Channels</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {accounts.map((acc) => {
                const isSelected = selectedAccountIds.includes(acc.id);
                return (
                  <div
                    key={acc.id}
                    onClick={() => toggleAccount(acc.id)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-indigo-600/15 border-indigo-500/40 text-white'
                        : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span
                        className={`h-3 w-3 rounded-full ${
                          acc.provider === 'TIKTOK'
                            ? 'bg-[#ff0050]'
                            : acc.provider === 'INSTAGRAM'
                            ? 'bg-[#e1306c]'
                            : acc.provider === 'FACEBOOK'
                            ? 'bg-[#1877f2]'
                            : 'bg-[#ff0000]'
                        }`}
                      />
                      <div>
                        <div className="text-sm font-semibold text-white">{acc.displayName}</div>
                        <div className="text-xs text-slate-500">{acc.provider}</div>
                      </div>
                    </div>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-indigo-400" />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 3: Base Caption & Customization */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-5">
            <h2 className="text-base font-bold text-white">3. Compose Caption &amp; Hashtags</h2>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Base Caption
              </label>
              <textarea
                rows={3}
                required
                value={baseCaption}
                onChange={(e) => setBaseCaption(e.target.value)}
                placeholder="Check out this gameplay clip! #shorts"
                className="w-full bg-[#0d1322] border border-slate-700/80 rounded-xl p-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center space-x-1">
                <Hash className="w-4 h-4 text-slate-500" />
                <span>Hashtags (Comma-separated)</span>
              </label>
              <input
                type="text"
                value={hashtags}
                onChange={(e) => setHashtags(e.target.value)}
                placeholder="efootball, gaming, viral"
                className="w-full bg-[#0d1322] border border-slate-700/80 rounded-xl p-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
              />
            </div>

            {/* Per Platform Overrides */}
            {selectedAccountIds.length > 0 && (
              <div className="pt-4 border-t border-slate-800 space-y-4">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Platform Specific Overrides (Optional)
                </div>
                {selectedAccountIds.map((accId) => {
                  const acc = accounts.find((a) => a.id === accId);
                  if (!acc) return null;
                  return (
                    <div key={accId} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
                      <div className="text-xs font-semibold text-indigo-400">{acc.displayName} ({acc.provider})</div>
                      {acc.provider === 'YOUTUBE' && (
                        <input
                          type="text"
                          value={customTitles[accId] || ''}
                          onChange={(e) => setCustomTitles({ ...customTitles, [accId]: e.target.value })}
                          placeholder="Video Title (YouTube Shorts)"
                          className="w-full bg-[#090d16] border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
                        />
                      )}
                      <textarea
                        rows={2}
                        value={customCaptions[accId] || ''}
                        onChange={(e) => setCustomCaptions({ ...customCaptions, [accId]: e.target.value })}
                        placeholder={`Custom caption for ${acc.provider} (Overrides base caption)`}
                        className="w-full bg-[#090d16] border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Preview & Action Panel */}
        <div className="space-y-6">
          {/* Live Preview Panel */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Live Preview</h3>
            <div className="aspect-[9/16] w-full max-w-[240px] mx-auto bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden flex flex-col justify-between p-4 relative shadow-2xl">
              <div className="flex items-center space-x-2 text-xs font-semibold text-slate-300 z-10">
                <Video className="w-4 h-4 text-indigo-400" />
                <span>Vertical 9:16 Video</span>
              </div>

              <div className="space-y-2 z-10">
                <div className="text-xs font-bold text-white line-clamp-2">
                  {baseCaption || 'Your caption preview will appear here...'}
                </div>
                <div className="text-[10px] text-indigo-300 flex flex-wrap gap-1">
                  {hashtags.split(',').map((t, idx) => (
                    <span key={idx}>#{t.trim().replace(/^#/, '')}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Schedule / Publish Options */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-5">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Delivery Settings</h3>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-indigo-400" />
                <span className="text-sm font-semibold text-white">Schedule for later</span>
              </div>
              <input
                type="checkbox"
                checked={isScheduled}
                onChange={(e) => setIsScheduled(e.target.checked)}
                className="h-5 w-5 rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
              />
            </div>

            {isScheduled && (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Publish Date &amp; Time</label>
                  <input
                    type="datetime-local"
                    value={scheduledAt}
                    onChange={(e) => setScheduledAt(e.target.value)}
                    className="w-full bg-[#0d1322] border border-slate-700/80 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Timezone</label>
                  <input
                    type="text"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full bg-[#0d1322] border border-slate-700/80 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="gradient-button w-full py-4 px-4 rounded-xl text-sm font-bold text-white flex items-center justify-center space-x-2 shadow-xl shadow-indigo-500/30 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'Processing Post...' : isScheduled ? 'Schedule Post' : 'Publish Now'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
