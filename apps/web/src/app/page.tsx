'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Share2,
  ArrowRight,
  Video,
  Calendar,
  ShieldCheck,
  Zap,
  Check,
  ChevronDown,
  ChevronUp,
  Layers,
  Globe,
  Clock,
  Sparkles,
  TrendingUp,
  Bell,
  Lock,
  PlayCircle,
  CheckCircle2,
  Sliders,
  Repeat,
  Tv,
} from 'lucide-react';

export default function LandingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Do I need developer access or official API keys to use AutoPost?',
      a: 'No! AutoPost handles all official OAuth integrations directly. Simply click "Connect", authenticate with your TikTok, Instagram, Facebook, or YouTube account, and you are ready to publish immediately.',
    },
    {
      q: 'Will a failure on one platform affect my posts on other platforms?',
      a: 'Never. AutoPost uses strict platform failure isolation. If Instagram rate limits or fails, your TikTok, Facebook, and YouTube Shorts will still publish on schedule without interruption.',
    },
    {
      q: 'What video formats and aspect ratios are supported?',
      a: 'We support MP4, MOV, and WEBM video files up to 500MB. For optimal cross-platform formatting, we recommend 9:16 vertical videos (1080x1920).',
    },
    {
      q: 'How does AutoPost protect my social account access tokens?',
      a: 'All access and refresh tokens are encrypted at rest using AES-256-GCM encryption keys. Tokens are processed in isolated worker memory and never exposed to the client or log files.',
    },
    {
      q: 'Can I schedule posts in my own local timezone?',
      a: 'Yes! AutoPost lets you pick any timezone (e.g. Africa/Lagos, America/New_York, Europe/London). Posts are stored safely in UTC and triggered precisely when due.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      {/* 1. Header Navigation */}
      <header className="border-b border-slate-800/80 sticky top-0 z-50 bg-[#070b14]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-[2px] shadow-lg shadow-indigo-500/20">
              <div className="h-full w-full bg-[#070b14] rounded-[10px] flex items-center justify-center">
                <Share2 className="h-5 w-5 text-indigo-400" />
              </div>
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              AutoPost
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center space-x-4">
            <Link
              href="/login"
              className="text-sm font-semibold text-slate-300 hover:text-white px-4 py-2 rounded-xl transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="gradient-button text-sm font-semibold text-white px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-500/25 flex items-center space-x-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative pt-20 pb-28 px-6 max-w-7xl mx-auto text-center">
        {/* Glow backdrop */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[700px] h-[450px] bg-gradient-to-tr from-indigo-600/25 via-purple-600/20 to-pink-500/15 blur-[140px] rounded-full pointer-events-none" />

        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-card border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-8 shadow-inner">
          <Zap className="w-3.5 h-3.5 text-indigo-400" />
          <span>Next-Gen Short Video Auto-Publisher</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.12]">
          The better way to <br />
          <span className="gradient-text">publish your short videos</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-normal">
          Upload your video asset once, customize captions per network, and automatically distribute across TikTok, Instagram Reels, Facebook Reels, and YouTube Shorts.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/register"
            className="gradient-button w-full sm:w-auto text-base font-bold text-white px-9 py-4 rounded-xl shadow-xl shadow-indigo-500/30 flex items-center justify-center space-x-2"
          >
            <span>Get Started for Free</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto glass-card-interactive text-base font-semibold text-slate-200 px-8 py-4 rounded-xl text-center"
          >
            Explore Live Dashboard
          </Link>
        </div>

        {/* Floating Perspective Hero Mockup Graphic */}
        <div className="mt-16 relative max-w-4xl mx-auto">
          <div className="relative rounded-3xl p-3 bg-gradient-to-b from-indigo-500/20 via-slate-800/40 to-slate-950/80 border border-slate-700/60 shadow-2xl shadow-indigo-500/10">
            <div className="glass-card rounded-2xl p-6 md:p-8 text-left space-y-6 overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="h-3 w-3 rounded-full bg-rose-500" />
                  <div className="h-3 w-3 rounded-full bg-amber-500" />
                  <div className="h-3 w-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono text-slate-500 ml-2">AutoPost Composer &amp; Multi-Channel Distribution</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20 flex items-center space-x-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Queued for 4 Channels</span>
                </span>
              </div>

              {/* Mockup Content Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
                  <div className="aspect-[9/16] rounded-lg bg-indigo-950/50 border border-indigo-500/30 flex flex-col justify-between p-3 relative overflow-hidden">
                    <div className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider flex items-center space-x-1">
                      <PlayCircle className="w-3.5 h-3.5" />
                      <span>Shorts 9:16</span>
                    </div>
                    <div className="text-[11px] font-bold text-white line-clamp-2">
                      New gameplay clutch moment! 🔥 #shorts #gaming
                    </div>
                  </div>
                  <div className="text-xs text-center font-semibold text-slate-400">gameplay_clip_final.mp4</div>
                </div>

                <div className="md:col-span-2 space-y-3">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Simultaneous Destinations</div>
                  <div className="space-y-2.5">
                    <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="h-3 w-3 rounded-full bg-[#ff0050]" />
                        <span className="text-xs font-bold text-white">TikTok Video</span>
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">Ready to Publish</span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="h-3 w-3 rounded-full bg-[#e1306c]" />
                        <span className="text-xs font-bold text-white">Instagram Reels</span>
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">Ready to Publish</span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="h-3 w-3 rounded-full bg-[#1877f2]" />
                        <span className="text-xs font-bold text-white">Facebook Reels</span>
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">Ready to Publish</span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="h-3 w-3 rounded-full bg-[#ff0000]" />
                        <span className="text-xs font-bold text-white">YouTube Shorts</span>
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">Ready to Publish</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Section: "With us, publishing is easy" Bento Grid */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            With us, publishing is easy
          </h2>
          <p className="text-base md:text-lg text-slate-400">
            Effortless video distribution for solo creators, powerful automation for fast-growing teams and agencies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Bento Card 1: Connect your social accounts */}
          <div className="glass-card p-8 rounded-3xl border border-slate-800 flex flex-col justify-between space-y-6 relative overflow-hidden group hover:border-indigo-500/40 transition-all">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-white">Connect your channels in seconds</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Official OAuth authorization for TikTok, Instagram, Facebook Pages, and YouTube Channels. No scraping, no risky browser automation.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">Connected Social Networks</span>
                <span className="text-xs font-bold text-indigo-400">4 Active</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700 flex items-center space-x-2 text-white font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff0050]" />
                  <span>TikTok</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700 flex items-center space-x-2 text-white font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e1306c]" />
                  <span>Instagram</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700 flex items-center space-x-2 text-white font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1877f2]" />
                  <span>Facebook</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700 flex items-center space-x-2 text-white font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff0000]" />
                  <span>YouTube</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Card 2: Notify & Status automatically */}
          <div className="glass-card p-8 rounded-3xl border border-slate-800 flex flex-col justify-between space-y-6 relative overflow-hidden group hover:border-indigo-500/40 transition-all">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-white">Live status &amp; instant notifications</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Track each job status independently. When a post publishes successfully, receive direct links to the live post identifier.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-between text-xs text-indigo-300 font-semibold">
                <div className="flex items-center space-x-2">
                  <Bell className="w-4 h-4 text-indigo-400" />
                  <span>YouTube Shorts Published</span>
                </div>
                <span className="text-slate-400 font-normal">Just now</span>
              </div>
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between text-xs text-emerald-300 font-semibold">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>TikTok Video Live</span>
                </div>
                <span className="text-slate-400 font-normal">2m ago</span>
              </div>
            </div>
          </div>

          {/* Bento Card 3: Custom captions & titles */}
          <div className="glass-card p-8 rounded-3xl border border-slate-800 flex flex-col justify-between space-y-6 relative overflow-hidden group hover:border-indigo-500/40 transition-all">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-white">Customize per platform</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Add titles for YouTube Shorts, channel-specific captions for Instagram, and optimized hashtags for TikTok in one screen.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="text-xs font-semibold text-slate-300">Base Caption Override</div>
              <div className="p-3 rounded-xl bg-slate-800/60 text-xs text-slate-300 font-mono">
                YouTube Title: Best 5 Creator Tools 2026 🔥
              </div>
            </div>
          </div>

          {/* Bento Card 4: Multi-Timezone Scheduler */}
          <div className="glass-card p-8 rounded-3xl border border-slate-800 flex flex-col justify-between space-y-6 relative overflow-hidden group hover:border-indigo-500/40 transition-all">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-white">Set queue &amp; timezone scheduling</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Pick your exact local timezone. BullMQ workers trigger publishing at the precise scheduled minute while you sleep.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-indigo-400" />
                <div className="text-xs">
                  <div className="font-bold text-white">Scheduled for Today at 16:00</div>
                  <div className="text-slate-400">Africa/Lagos (UTC+1)</div>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-bold border border-purple-500/20">Active Queue</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Section: Metrics Impact ("See how creators grow") */}
      <section id="solutions" className="py-20 px-6 max-w-7xl mx-auto border-y border-slate-800/80 bg-slate-900/20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">Measurable Growth</div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              See how creators grow with AutoPost
            </h2>
          </div>
          <p className="text-sm md:text-base text-slate-400 max-w-md">
            Streamlining video publishing helps solo creators and media teams expand their reach without increasing workload.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="p-6 rounded-2xl glass-card border border-slate-800">
            <div className="text-4xl md:text-5xl font-black text-white gradient-text">340%</div>
            <div className="text-sm font-semibold text-slate-300 mt-2">Increase in total views</div>
            <div className="text-xs text-slate-500 mt-1">Cross-posting to 4 networks</div>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-slate-800">
            <div className="text-4xl md:text-5xl font-black text-white gradient-text">14 hrs</div>
            <div className="text-sm font-semibold text-slate-300 mt-2">Saved per week</div>
            <div className="text-xs text-slate-500 mt-1">Eliminating manual uploads</div>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-slate-800">
            <div className="text-4xl md:text-5xl font-black text-white gradient-text">99.9%</div>
            <div className="text-sm font-semibold text-slate-300 mt-2">Publishing success rate</div>
            <div className="text-xs text-slate-500 mt-1">With automatic job retries</div>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-slate-800">
            <div className="text-4xl md:text-5xl font-black text-white gradient-text">4x</div>
            <div className="text-sm font-semibold text-slate-300 mt-2">More video output</div>
            <div className="text-xs text-slate-500 mt-1">Same creation effort</div>
          </div>
        </div>
      </section>

      {/* 5. Section: "... and so much more!" Quick Feature Blocks */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-12">
          ... and so much more!
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold">
              <Video className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-white text-base">MP4, MOV &amp; WEBM</h4>
            <p className="text-xs text-slate-400">Support for all major high-definition vertical video formats.</p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold">
              <Sliders className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-white text-base">Smart Metadata</h4>
            <p className="text-xs text-slate-400">Automatic resolution, aspect ratio, and video duration inspection.</p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center font-bold">
              <Lock className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-white text-base">AES-256 Security</h4>
            <p className="text-xs text-slate-400">OAuth tokens are encrypted at rest and never exposed to the web client.</p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
              <Repeat className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-white text-base">Idempotency Guard</h4>
            <p className="text-xs text-slate-400">SHA-256 idempotency key prevents duplicate publishing attempts.</p>
          </div>
        </div>
      </section>

      {/* 6. Section: Simple Pricing */}
      <section id="pricing" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-800/80">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Transparent Pricing</div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Simple pricing based on your needs
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Choose the plan that fits your volume. Upgrade or cancel anytime.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 mt-4">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                billingCycle === 'monthly' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                billingCycle === 'annual' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Starter Plan */}
          <div className="glass-card p-8 rounded-3xl border border-slate-800 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="text-base font-bold text-slate-300">Free Starter</div>
              <div className="text-4xl font-extrabold text-white">
                $0 <span className="text-xs text-slate-500 font-normal">/ month</span>
              </div>
              <p className="text-xs text-slate-400">Ideal for new creators exploring multi-platform publishing.</p>
              <div className="pt-4 border-t border-slate-800 space-y-3 text-xs text-slate-300">
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Up to 10 published posts / month</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>2 Connected Social Accounts</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Standard Video Processing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Basic Post History</span>
                </div>
              </div>
            </div>
            <Link
              href="/register"
              className="w-full py-3.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs text-center transition-colors"
            >
              Get Started Free
            </Link>
          </div>

          {/* Pro Creator Plan (Highlighted) */}
          <div className="glass-card p-8 rounded-3xl border-2 border-indigo-500 flex flex-col justify-between space-y-8 relative shadow-2xl shadow-indigo-500/15">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-[10px] font-bold uppercase tracking-wider">
              Most Popular • 14-Day Free Trial
            </div>

            <div className="space-y-4 pt-2">
              <div className="text-base font-bold text-indigo-400">Pro Creator</div>
              <div className="text-4xl font-extrabold text-white">
                {billingCycle === 'annual' ? '$15' : '$19'}{' '}
                <span className="text-xs text-slate-500 font-normal">/ month</span>
              </div>
              <p className="text-xs text-slate-400">For serious creators publishing daily across all 4 networks.</p>
              <div className="pt-4 border-t border-slate-800 space-y-3 text-xs text-slate-300">
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Unlimited Video Publishing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Connect TikTok, IG, FB, and YouTube</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Multi-Timezone Scheduler</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Explicit Failure Retry Guard</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Priority Queue Workers</span>
                </div>
              </div>
            </div>
            <Link
              href="/register"
              className="gradient-button w-full py-3.5 px-4 rounded-xl text-white font-bold text-xs text-center shadow-lg shadow-indigo-500/25"
            >
              Start Pro Trial
            </Link>
          </div>

          {/* Agency & Team Plan */}
          <div className="glass-card p-8 rounded-3xl border border-slate-800 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="text-base font-bold text-slate-300">Agency &amp; Team</div>
              <div className="text-4xl font-extrabold text-white">
                {billingCycle === 'annual' ? '$39' : '$49'}{' '}
                <span className="text-xs text-slate-500 font-normal">/ month</span>
              </div>
              <p className="text-xs text-slate-400">For social media managers and creator agencies handling multiple brands.</p>
              <div className="pt-4 border-t border-slate-800 space-y-3 text-xs text-slate-300">
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Everything in Pro Plan</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Multiple Workspaces</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Team Collaboration &amp; Approvals</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Dedicated Support Manager</span>
                </div>
              </div>
            </div>
            <Link
              href="/register"
              className="w-full py-3.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs text-center transition-colors"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Section: Testimonials ("See why creators love AutoPost") */}
      <section id="testimonials" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-800/80 bg-slate-900/10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest">User Testimonials</div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            See why creators love AutoPost
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Our users are our best ambassadors. Discover how AutoPost changed their publishing workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 rounded-3xl border border-slate-800 space-y-4">
            <p className="text-sm text-slate-300 italic leading-relaxed">
              &quot;AutoPost reduced my daily publishing routine from 45 minutes down to 3 minutes. Uploading once and letting workers publish to TikTok and YouTube Shorts on schedule is a game changer.&quot;
            </p>
            <div className="flex items-center space-x-3 pt-4 border-t border-slate-800">
              <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
                JD
              </div>
              <div>
                <div className="text-xs font-bold text-white">James Davies</div>
                <div className="text-[11px] text-slate-500">Gaming Creator (1.2M Followers)</div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-slate-800 space-y-4">
            <p className="text-sm text-slate-300 italic leading-relaxed">
              &quot;The failure isolation is what makes this software essential. When Meta APIs had temporary downtime, my TikTok and YouTube posts still published cleanly, and I retried Facebook with 1 click!&quot;
            </p>
            <div className="flex items-center space-x-3 pt-4 border-t border-slate-800">
              <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-pink-500 to-rose-500 flex items-center justify-center text-white font-bold text-xs">
                SK
              </div>
              <div>
                <div className="text-xs font-bold text-white">Sarah Chen</div>
                <div className="text-[11px] text-slate-500">Tech &amp; SaaS Content Creator</div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-slate-800 space-y-4">
            <p className="text-sm text-slate-300 italic leading-relaxed">
              &quot;More elegant than Buffer, more focused on short video than Hootsuite. AutoPost handles vertical Reels &amp; Shorts exactly the way modern creators need.&quot;
            </p>
            <div className="flex items-center space-x-3 pt-4 border-t border-slate-800">
              <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-xs">
                MA
              </div>
              <div>
                <div className="text-xs font-bold text-white">Marcus Adebayo</div>
                <div className="text-[11px] text-slate-500">Digital Media Agency Lead</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Section: Frequently Asked Questions */}
      <section id="faq" className="py-24 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Support &amp; Clarity</div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Frequently asked questions
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Everything you need to know about AutoPost short-form publishing.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="glass-card rounded-2xl border border-slate-800 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between space-x-4 focus:outline-none"
                >
                  <span className="text-base font-bold text-white">{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-500 flex-shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Final Banner CTA */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="glass-card p-12 md:p-16 rounded-3xl border border-indigo-500/40 relative overflow-hidden text-center space-y-6 shadow-2xl shadow-indigo-500/20">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 via-purple-600/10 to-pink-600/10" />
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight max-w-3xl mx-auto leading-tight">
            Smarter, simpler video publishing starts today
          </h2>
          <p className="text-slate-400 text-base md:text-lg max-w-xl mx-auto">
            Join thousands of creators who publish to TikTok, Instagram, Facebook, and YouTube Shorts from one dashboard.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="gradient-button px-9 py-4 rounded-xl text-base font-bold text-white shadow-xl shadow-indigo-500/30 flex items-center space-x-2"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/login"
              className="glass-card-interactive px-8 py-4 rounded-xl text-base font-semibold text-slate-200"
            >
              Log In to Account
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Footer */}
      <footer className="border-t border-slate-800/80 py-12 px-6 bg-[#05080e] text-slate-400 text-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-[1px]">
                <div className="h-full w-full bg-[#05080e] rounded-[7px] flex items-center justify-center">
                  <Share2 className="h-4 w-4 text-indigo-400" />
                </div>
              </div>
              <span className="text-lg font-extrabold text-white">AutoPost</span>
            </div>
            <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
              AutoPost is the ultimate multi-platform short-form video auto-publisher for TikTok, Instagram Reels, Facebook Reels, and YouTube Shorts.
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">Product</div>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="/create" className="hover:text-white transition-colors">Composer</a></li>
              <li><a href="/accounts" className="hover:text-white transition-colors">Social Accounts</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">Solutions</div>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Solo Creators</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gaming Channels</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tech &amp; SaaS Brands</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Social Agencies</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">Company</div>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <span>© 2026 AutoPost SaaS. All rights reserved.</span>
          <span>Crafted for high-converting short video publishing.</span>
        </div>
      </footer>
    </div>
  );
}
