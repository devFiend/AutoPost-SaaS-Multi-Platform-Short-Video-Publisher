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
  Clock,
  Bell,
  Lock,
  Play,
  CheckCircle2,
  Sliders,
  Globe,
  CreditCard,
  MousePointer,
  X,
  Phone,
  Mic,
  VideoOff,
  UserCheck,
} from 'lucide-react';

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Do you need an account to use AutoPost?',
      a: 'An account is quick and free to set up. Once signed in, you can connect your TikTok, Instagram, Facebook, and YouTube channels with official OAuth authorization.',
    },
    {
      q: 'Where do I download the latest version of AutoPost?',
      a: 'AutoPost is a 100% web-based SaaS platform accessible directly from any browser on desktop, tablet, or mobile devices.',
    },
    {
      q: 'How do I upgrade my subscription plan?',
      a: 'You can upgrade or switch your plan anytime from your AutoPost dashboard under Account Settings with 1-click billing.',
    },
    {
      q: 'How does automatic failure isolation work?',
      a: 'If a single social network rate-limits or experiences an API error, AutoPost isolates that failure, allowing all other connected networks to publish on schedule.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FE] text-slate-900 font-sans selection:bg-indigo-600 selection:text-white overflow-x-hidden">
      {/* ==================== 1. TOP NAVIGATION BAR ==================== */}
      <header className="sticky top-0 z-50 bg-[#F5F7FE]/90 backdrop-blur-md border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center space-x-2.5">
            <div className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/20">
              <Share2 className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              AutoPost
            </span>
          </div>

          {/* Center Links (Picktime Navigation) */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
            <div className="relative group">
              <button className="flex items-center space-x-1 hover:text-slate-900 transition-colors">
                <span>Products</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            <a href="#features" className="hover:text-slate-900 transition-colors">Solutions</a>
            <a href="#solutions" className="hover:text-slate-900 transition-colors">Enterprise</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-3">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-700 hover:text-slate-900 px-4 py-2 rounded-xl transition-colors bg-white border border-slate-200 shadow-sm"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="picktime-btn-primary text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md"
            >
              Signup
            </Link>
          </div>
        </div>
      </header>

      {/* ==================== 2. HERO SECTION ==================== */}
      <section className="pt-16 pb-24 px-6 max-w-7xl mx-auto text-center relative">
        {/* Ambient Subtle Gradient Mesh */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[800px] h-[500px] bg-gradient-to-tr from-blue-100/50 via-indigo-100/40 to-purple-100/50 blur-[120px] rounded-full pointer-events-none" />

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-[1.12]">
          The better way to <br />
          <span className="text-slate-900">schedule your short videos</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
          A fully customizable scheduling experience for creators, businesses, and modern media teams.
        </p>

        {/* Primary Hero Button */}
        <div className="mt-8">
          <Link
            href="/register"
            className="picktime-btn-secondary inline-block px-7 py-3 rounded-xl text-sm font-semibold shadow-sm border border-slate-300"
          >
            Get started
          </Link>
        </div>

        {/* ==================== HERO PERSPECTIVE MOCKUP (Picktime Style) ==================== */}
        <div className="mt-16 relative max-w-5xl mx-auto">
          {/* Floating Connecting Icon Badges Radiating Around Central Card */}
          <div className="hidden md:flex absolute -left-10 top-12 h-11 w-11 rounded-2xl bg-white border border-slate-200/80 shadow-lg items-center justify-center text-indigo-600 animate-float-slow">
            <Phone className="w-5 h-5" />
          </div>

          <div className="hidden md:flex absolute -right-10 top-20 h-11 w-11 rounded-2xl bg-white border border-slate-200/80 shadow-lg items-center justify-center text-purple-600 animate-float-reverse">
            <Video className="w-5 h-5" />
          </div>

          <div className="hidden md:flex absolute -left-14 bottom-24 h-11 w-11 rounded-2xl bg-white border border-slate-200/80 shadow-lg items-center justify-center text-rose-500 animate-float-reverse">
            <Bell className="w-5 h-5" />
          </div>

          <div className="hidden md:flex absolute -right-12 bottom-32 h-11 w-11 rounded-2xl bg-white border border-slate-200/80 shadow-lg items-center justify-center text-blue-600 animate-float-slow">
            <Clock className="w-5 h-5" />
          </div>

          <div className="hidden md:flex absolute left-1/4 -top-8 h-10 w-10 rounded-2xl bg-white border border-slate-200/80 shadow-lg items-center justify-center text-emerald-600 animate-float-slow">
            <Mic className="w-4 h-4" />
          </div>

          <div className="hidden md:flex absolute right-1/4 -top-8 h-10 w-10 rounded-2xl bg-white border border-slate-200/80 shadow-lg items-center justify-center text-amber-500 animate-float-reverse">
            <Sliders className="w-4 h-4" />
          </div>

          {/* Background Layered Card Left: "Who Should Join it?" */}
          <div className="hidden lg:block absolute left-0 top-12 w-[340px] p-6 rounded-3xl bg-white border border-slate-200/80 shadow-lg text-left -rotate-6 transform transition-transform hover:rotate-0 z-0">
            <div className="text-xs font-bold text-slate-800 mb-3 flex items-center justify-between">
              <span>Who Should Join it?</span>
              <X className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="space-y-2 text-xs text-slate-600">
              <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <span>Name or email address</span>
                <span className="text-[10px] text-slate-400">+ Add</span>
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <div className="h-7 w-7 rounded-full bg-indigo-500 text-white font-bold text-[10px] flex items-center justify-center">JD</div>
                <div className="h-7 w-7 rounded-full bg-rose-500 text-white font-bold text-[10px] flex items-center justify-center">SC</div>
                <div className="h-7 w-7 rounded-full bg-emerald-500 text-white font-bold text-[10px] flex items-center justify-center">MA</div>
              </div>
            </div>
          </div>

          {/* Background Layered Card Right: Calendar Slots */}
          <div className="hidden lg:block absolute right-0 top-16 w-[340px] p-6 rounded-3xl bg-white border border-slate-200/80 shadow-lg text-left rotate-6 transform transition-transform hover:rotate-0 z-0">
            <div className="text-xs font-bold text-slate-800 mb-3">Available Time Slots</div>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-900 font-semibold border border-indigo-100 flex justify-between">
                <span>Today, 11:45 PM</span>
                <span className="text-emerald-600 font-bold">Bookable</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 text-slate-700 border border-slate-100 flex justify-between">
                <span>Tomorrow, 3:45 PM</span>
                <span className="text-slate-400">Available</span>
              </div>
            </div>
          </div>

          {/* Foreground Central Modal ("New Repeating Availability" / "New Video Schedule") */}
          <div className="picktime-card max-w-2xl mx-auto p-6 md:p-8 text-left relative z-10 shadow-2xl bg-white border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <span className="text-sm font-bold text-slate-900">New Video Schedule Availability</span>
              <button className="h-6 w-6 rounded-md bg-slate-100 text-slate-400 hover:text-slate-600 flex items-center justify-center">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
              {/* Left Step Sidebar */}
              <div className="space-y-3 text-xs font-medium text-slate-500 sm:border-r sm:border-slate-100 sm:pr-4">
                <div className="flex items-center space-x-2 text-indigo-600 font-bold">
                  <span className="h-5 w-5 rounded-full bg-indigo-100 flex items-center justify-center text-[10px]">1</span>
                  <span>Details</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-400">
                  <span className="h-5 w-5 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">2</span>
                  <span>Availability</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-400">
                  <span className="h-5 w-5 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">3</span>
                  <span>Attendees</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-400">
                  <span className="h-5 w-5 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">4</span>
                  <span>Notifications</span>
                </div>
              </div>

              {/* Right Input Form */}
              <div className="sm:col-span-3 space-y-4 text-xs">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Event Name</label>
                  <input
                    type="text"
                    readOnly
                    value="Design manager interview | Short Video Post"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/80 font-medium text-slate-800 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Duration</label>
                    <select readOnly className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/80 font-medium text-slate-800 focus:outline-none">
                      <option>1 Hour</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Video Conferencing</label>
                    <select readOnly className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/80 font-medium text-slate-800 focus:outline-none">
                      <option>TikTok &amp; IG Reels</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Additional Information (Optional)</label>
                  <input
                    type="text"
                    readOnly
                    placeholder="Anything else you want to add about this event?"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/80 font-medium text-slate-400 focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex justify-end space-x-2">
                  <button className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 font-semibold text-xs">
                    Previous
                  </button>
                  <button className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-semibold text-xs shadow-md shadow-indigo-600/20">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. BENTO GRID: "With us, scheduling is easy" ==================== */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            With us, scheduling is easy
          </h2>
          <p className="text-base md:text-lg text-slate-600">
            Effortless scheduling for individuals, powerful solutions for fast-growing modern companies.
          </p>
        </div>

        {/* 2x2 Bento Grid matching Picktime Image 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Bento Card 1: Connect your calendar (Sky Blue Gradient) */}
          <div className="picktime-card-hover bento-card-blue p-8 flex flex-col justify-between space-y-8 min-h-[440px]">
            <div className="space-y-3 text-center">
              <h3 className="text-2xl font-bold text-slate-900">Connect your calendar</h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                We&apos;ll handle all the cross-referencing, so you don&apos;t have to worry about double bookings.
              </p>
              <div className="pt-2">
                <Link href="/pricing" className="picktime-btn-secondary inline-block px-5 py-2 rounded-xl text-xs font-semibold">
                  See pricing
                </Link>
              </div>
            </div>

            {/* Concentric Orbital Radial Circles SVG */}
            <div className="relative h-48 flex items-center justify-center">
              <svg className="absolute w-64 h-64 text-indigo-200/60" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
              </svg>
              {/* Central Badge */}
              <div className="z-10 bg-white border border-slate-200 shadow-md px-5 py-2 rounded-2xl font-extrabold text-xs text-indigo-600">
                AutoPost
              </div>
              {/* Orbiting Platform Badges */}
              <div className="absolute top-4 left-1/4 bg-white border border-slate-200 p-2 rounded-xl shadow-sm text-xs font-bold text-[#ff0050]">
                TikTok
              </div>
              <div className="absolute top-8 right-1/4 bg-white border border-slate-200 p-2 rounded-xl shadow-sm text-xs font-bold text-[#e1306c]">
                IG Reels
              </div>
              <div className="absolute bottom-6 left-1/3 bg-white border border-slate-200 p-2 rounded-xl shadow-sm text-xs font-bold text-[#ff0000]">
                YT Shorts
              </div>
              <div className="absolute bottom-10 right-1/3 bg-white border border-slate-200 p-2 rounded-xl shadow-sm text-xs font-bold text-[#1877f2]">
                FB Reels
              </div>
            </div>
          </div>

          {/* Bento Card 2: Notify automatically (Soft Purple Gradient) */}
          <div className="picktime-card-hover bento-card-purple p-8 flex flex-col justify-between space-y-8 min-h-[440px]">
            <div className="space-y-3 text-center">
              <h3 className="text-2xl font-bold text-slate-900">Notify automatically</h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                AutoPost automatically reminds your clients and team of upcoming bookings and scheduled posts.
              </p>
              <div className="pt-2">
                <Link href="/register" className="picktime-btn-secondary inline-block px-5 py-2 rounded-xl text-xs font-semibold">
                  Get started
                </Link>
              </div>
            </div>

            {/* Stacked Reminder Cards */}
            <div className="space-y-3 relative px-4">
              <div className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-sm text-left rotate-[-2deg]">
                <div className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider mb-1 flex items-center space-x-1">
                  <Bell className="w-3 h-3" />
                  <span>Reminder</span>
                </div>
                <div className="text-xs font-semibold text-slate-800">
                  You have a post scheduled on TikTok at 10:00AM
                </div>
              </div>

              <div className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-sm text-left rotate-[2deg] translate-y-[-8px]">
                <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-1 flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Status Update</span>
                </div>
                <div className="text-xs font-semibold text-slate-800">
                  YouTube Shorts published successfully with 100% reach
                </div>
              </div>
            </div>
          </div>

          {/* Bento Card 3: Choose how to meet (Soft Peach Gradient) */}
          <div className="picktime-card-hover bento-card-peach p-8 flex flex-col justify-between space-y-8 min-h-[440px]">
            <div className="space-y-3 text-center">
              <h3 className="text-2xl font-bold text-slate-900">Choose how to publish</h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                It could be a video upload, phone reminder, or scheduled queue slot. Total flexibility.
              </p>
              <div className="pt-2">
                <Link href="/register" className="picktime-btn-secondary inline-block px-5 py-2 rounded-xl text-xs font-semibold">
                  Get started
                </Link>
              </div>
            </div>

            {/* Avatar Connection UI */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex items-center justify-around">
              <div className="text-center space-y-1">
                <div className="h-12 w-12 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center mx-auto text-sm">
                  JD
                </div>
                <div className="text-xs font-bold text-slate-800">Creator</div>
              </div>

              <div className="h-0.5 w-16 bg-slate-200 relative flex items-center justify-center">
                <div className="h-2 w-2 rounded-full bg-indigo-600" />
              </div>

              <div className="text-center space-y-1">
                <div className="h-12 w-12 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center mx-auto text-sm">
                  SC
                </div>
                <div className="text-xs font-bold text-slate-800">Audience</div>
              </div>
            </div>
          </div>

          {/* Bento Card 4: Set your availability (Soft Indigo Gradient) */}
          <div className="picktime-card-hover bento-card-indigo p-8 flex flex-col justify-between space-y-8 min-h-[440px]">
            <div className="space-y-3 text-center">
              <h3 className="text-2xl font-bold text-slate-900">Set your availability</h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                Want to block off weekends? Set up any buffers? We make that easy.
              </p>
              <div className="pt-2">
                <Link href="/pricing" className="picktime-btn-secondary inline-block px-5 py-2 rounded-xl text-xs font-semibold">
                  See pricing
                </Link>
              </div>
            </div>

            {/* Time Slot Toggle Sliders */}
            <div className="space-y-3">
              <div className="bg-white border border-slate-200 p-3.5 rounded-2xl shadow-sm flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3 font-medium text-slate-800">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span>9:00 am - 6:00 pm</span>
                </div>
                <div className="h-5 w-9 rounded-full bg-indigo-600 p-0.5 flex items-center justify-end">
                  <div className="h-4 w-4 rounded-full bg-white shadow-sm" />
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-3.5 rounded-2xl shadow-sm flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3 font-medium text-slate-800">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span>10:00 am - 7:00 pm</span>
                </div>
                <div className="h-5 w-9 rounded-full bg-indigo-600 p-0.5 flex items-center justify-end">
                  <div className="h-4 w-4 rounded-full bg-white shadow-sm" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 4. STATS SECTION (Picktime Image 2) ==================== */}
      <section id="solutions" className="py-20 px-6 max-w-7xl mx-auto border-y border-slate-200/80 bg-white">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              See how businesses <br />
              grow with AutoPost
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md font-normal">
            Learn how teams of all sizes are using us scheduling automation platform to create value.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="text-5xl font-extrabold text-slate-900 tracking-tight">26%</div>
            <div className="text-xs text-slate-600 font-medium mt-2 leading-relaxed">
              increase in website bookings &amp; views
            </div>
          </div>

          <div>
            <div className="text-5xl font-extrabold text-slate-900 tracking-tight">143%</div>
            <div className="text-xs text-slate-600 font-medium mt-2 leading-relaxed">
              increase in client outreach
            </div>
          </div>

          <div>
            <div className="text-5xl font-extrabold text-slate-900 tracking-tight">20%</div>
            <div className="text-xs text-slate-600 font-medium mt-2 leading-relaxed">
              more sales meetings held
            </div>
          </div>

          <div>
            <div className="text-5xl font-extrabold text-slate-900 tracking-tight">80%</div>
            <div className="text-xs text-slate-600 font-medium mt-2 leading-relaxed">
              increase in partner calls
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 5. "Your all-purpose app" BENTO SECTION ==================== */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Your all-purpose scheduling app
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Tall Card ("Avoid meeting overload") */}
          <div className="picktime-card p-8 flex flex-col justify-between space-y-8 bento-card-teal">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-slate-900">Avoid meeting overload</h3>
              <p className="text-slate-600 text-sm">
                Only get booked when you want to. Set daily, weekly limits.
              </p>
              <div className="pt-2">
                <Link href="/register" className="picktime-btn-secondary inline-block px-5 py-2 rounded-xl text-xs font-semibold">
                  Get started
                </Link>
              </div>
            </div>

            {/* Dropdown Select Controls */}
            <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-3 text-left">
              <div className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-2">Notice and buffers</div>
              <div>
                <label className="block text-[10px] text-slate-500 font-medium mb-1">Minimum notice</label>
                <div className="p-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 flex justify-between">
                  <span>3 hours</span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-slate-500 font-medium mb-1">Buffer before event</label>
                  <div className="p-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 flex justify-between">
                    <span>30 mins</span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 font-medium mb-1">Buffer after event</label>
                  <div className="p-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 flex justify-between">
                    <span>30 mins</span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Stack (Top & Bottom Cards) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Top Right Card ("Reduce no-shows with") */}
            <div className="picktime-card p-8 bento-card-purple flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-md">
                <h3 className="text-2xl font-bold text-slate-900">Reduce no-shows with</h3>
                <p className="text-slate-600 text-sm">
                  Easily send sms or email reminders about bookings &amp; posts.
                </p>
              </div>

              <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm text-left space-y-1 w-full md:w-64">
                <div className="text-[10px] font-bold text-slate-900">Reminder: Design meeting in 30 m...</div>
                <div className="text-[10px] text-slate-500">This is a reminder about your upcoming event.</div>
              </div>
            </div>

            {/* Bottom Right Card ("Stand out with a custom") */}
            <div className="picktime-card p-8 bento-card-peach flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-md">
                <h3 className="text-2xl font-bold text-slate-900">Stand out with a custom</h3>
                <p className="text-slate-600 text-sm">
                  Only get booked when you want to. Set daily, weekly limits.
                </p>
              </div>

              <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm text-left flex items-center space-x-3 w-full md:w-64">
                <div className="h-10 w-10 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center text-xs">
                  RA
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Rick Astley</div>
                  <div className="text-[10px] font-medium text-slate-500">Dancing lessons</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. "... and so much more!" (Picktime Image 3) ==================== */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-slate-900 mb-12">
          ... and so much more!
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="picktime-card p-6 text-center space-y-3 bg-white">
            <div className="h-10 w-10 rounded-xl bg-orange-100 text-orange-600 mx-auto flex items-center justify-center">
              <CreditCard className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Accept payments</h4>
          </div>

          <div className="picktime-card p-6 text-center space-y-3 bg-white">
            <div className="h-10 w-10 rounded-xl bg-indigo-100 text-indigo-600 mx-auto flex items-center justify-center">
              <MousePointer className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Easy embeds</h4>
            <p className="text-[11px] text-slate-500">Embed your booking page anywhere with just a few clicks.</p>
          </div>

          <div className="picktime-card p-6 text-center space-y-3 bg-white">
            <div className="h-10 w-10 rounded-xl bg-blue-100 text-blue-600 mx-auto flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">65+ language</h4>
          </div>

          <div className="picktime-card p-6 text-center space-y-3 bg-white">
            <div className="h-10 w-10 rounded-xl bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Privacy first</h4>
          </div>
        </div>
      </section>

      {/* ==================== 7. PRICING SECTION (Picktime Image 3) ==================== */}
      <section id="pricing" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-200/80">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Simple pricing based <br />
              on your needs
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md font-normal">
            Discover a variety of our advanced features. Unlimited and free for individuals.
          </p>
        </div>

        {/* 3 Pricing Cards matching Picktime Image 3 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Individuals */}
          <div className="picktime-card p-8 bg-white flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="text-sm font-bold text-slate-800">Individuals</div>
              <div className="text-xs text-slate-500">Starts at</div>
              <div className="text-4xl font-extrabold text-slate-900">
                $0 <span className="text-xs text-slate-500 font-normal">per month/user</span>
              </div>
              <p className="text-xs text-slate-600">Good for individuals who are just starting out and simply want the essentials.</p>
              <div className="pt-2">
                <Link href="/register" className="picktime-btn-secondary w-full py-2.5 rounded-xl text-xs font-semibold text-center block">
                  Get started
                </Link>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs text-slate-700">
                <div className="font-bold text-slate-900">Free, forever</div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>1 user</span></div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>Unlimited calendars</span></div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>Unlimited event types</span></div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>Workflows</span></div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>Integrate with your favorite apps</span></div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>Accept payments via Stripe</span></div>
              </div>
            </div>
          </div>

          {/* Card 2: Teams (Highlighted Gradient Card with Top Black Badge) */}
          <div className="picktime-card p-8 bg-gradient-to-b from-indigo-50/80 to-white border-2 border-indigo-500 flex flex-col justify-between space-y-8 relative shadow-xl shadow-indigo-100">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
              30 days free trial
            </div>

            <div className="space-y-4 pt-2">
              <div className="text-sm font-bold text-indigo-950">Teams</div>
              <div className="text-xs text-slate-500">Starts at</div>
              <div className="text-4xl font-extrabold text-slate-900">
                $12 <span className="text-xs text-slate-500 font-normal">per month/user</span>
              </div>
              <p className="text-xs text-slate-600">Highly recommended for small teams who seek to upgrade their time &amp; perform.</p>
              <div className="pt-2">
                <Link href="/register" className="picktime-btn-primary w-full py-2.5 rounded-xl text-xs font-semibold text-center block shadow-md">
                  Get started
                </Link>
              </div>

              <div className="pt-4 border-t border-indigo-100 space-y-2.5 text-xs text-slate-700">
                <div className="font-bold text-slate-900">Free plan features, plus:</div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>1 team</span></div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>Schedule meetings as a team</span></div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>Round-Robin, Fixed Round-Robin</span></div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>Collective Events</span></div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>Advanced Routing Forms</span></div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>Team Workflows</span></div>
              </div>
            </div>
          </div>

          {/* Card 3: Enterprise */}
          <div className="picktime-card p-8 bg-white flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="text-sm font-bold text-slate-800">Enterprise</div>
              <div className="text-xs text-slate-500">Starts at</div>
              <div className="text-4xl font-extrabold text-slate-900">
                $15k <span className="text-xs text-slate-500 font-normal">per year</span>
              </div>
              <p className="text-xs text-slate-600">Robust scheduling for larger teams looking to have more control, privacy &amp; security.</p>
              <div className="pt-2">
                <Link href="/register" className="picktime-btn-secondary w-full py-2.5 rounded-xl text-xs font-semibold text-center block">
                  Contact us
                </Link>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs text-slate-700">
                <div className="font-bold text-slate-900">Organization plan features, plus:</div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>1 parent team and unlimited sub-teams</span></div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>Organization workflows</span></div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>Insights - analyze your booking data</span></div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>Active directory sync</span></div>
                <div className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-600" /><span>24/7 Email, Chat and Phone support</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Monochrome Logo Bar (Picktime Style) */}
        <div className="mt-16 pt-10 border-t border-slate-200/80 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-medium text-slate-500">
          <span>Trusted by fast-growing companies around the world</span>
          <div className="flex flex-wrap items-center justify-center gap-8 font-black text-slate-400 text-sm tracking-wider uppercase">
            <span>Rakuten</span>
            <span>L&apos;ORÉAL</span>
            <span>airbnb</span>
            <span>MERCURY</span>
            <span>WWF</span>
          </div>
        </div>
      </section>

      {/* ==================== 8. TESTIMONIALS SECTION (Picktime Image 3) ==================== */}
      <section id="testimonials" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-200/80">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              See why our users <br />
              loves Picktime?
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md font-normal">
            Our users are our best ambassadors. Discover why we&apos;re the top choice for scheduling meetings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Quote Card */}
          <div className="md:col-span-2 picktime-card p-8 bg-white flex flex-col justify-between space-y-6">
            <p className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              &quot;More elegant than Calendly, more open than SavvyCal, Picktime works and it feels just right.&quot;
            </p>
            <div className="flex items-center space-x-3 pt-4 border-t border-slate-100">
              <div className="h-10 w-10 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center text-xs">
                JJ
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">James Jennings</div>
                <div className="text-[11px] text-slate-500">Marketing Manager</div>
              </div>
            </div>
          </div>

          {/* User Avatar Cards */}
          <div className="space-y-6">
            <div className="picktime-card p-6 bg-white flex items-center space-x-3">
              <div className="h-10 w-10 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center text-xs">
                KD
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Kent C. Dodds</div>
                <div className="text-[11px] text-slate-500">CEO of EpicWeb</div>
              </div>
            </div>

            <div className="picktime-card p-6 bg-white flex items-center space-x-3">
              <div className="h-10 w-10 rounded-full bg-emerald-500 text-white font-bold flex items-center justify-center text-xs">
                AM
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Aria Minaei</div>
                <div className="text-[11px] text-slate-500">CEO, Theatre.JS</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 9. FAQ ACCORDION SECTION (Picktime Image 4) ==================== */}
      <section id="faq" className="py-24 px-6 max-w-3xl mx-auto">
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Frequently asked questions
          </h2>
          <p className="text-sm md:text-base text-slate-600">
            Find questions and answers related to the schedule meeting, pricing, updates, and support.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className={`picktime-card overflow-hidden transition-all ${
                  isOpen ? 'bento-card-blue border-indigo-200' : 'bg-white'
                }`}
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between space-x-4 focus:outline-none"
                >
                  <span className="text-sm font-bold text-slate-900">{faq.q}</span>
                  <span className="text-slate-400 font-bold text-base">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <button className="picktime-btn-secondary px-6 py-2.5 rounded-xl text-xs font-semibold">
            View all FAQs
          </button>
        </div>
      </section>

      {/* ==================== 10. FOOTER BANNER & NAVIGATION (Picktime Image 4) ==================== */}
      <footer className="pt-20 pb-12 px-6 max-w-7xl mx-auto border-t border-slate-200/80">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-16">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              Smarter, simpler <br />
              scheduling
            </h2>
          </div>
          <div className="space-y-2">
            <p className="text-xs text-slate-600 max-w-xs leading-relaxed">
              A fully customisable scheduling experience for individuals, businesses.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <Link href="/login" className="picktime-btn-secondary px-5 py-2.5 rounded-xl text-xs font-semibold">
                Log in
              </Link>
              <Link href="/register" className="picktime-btn-primary px-5 py-2.5 rounded-xl text-xs font-semibold">
                Signup
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="pt-12 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 text-xs font-medium text-slate-600">
          <div>
            <div className="font-bold text-slate-900 mb-3">Solutions</div>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-indigo-600">Individuals</a></li>
              <li><a href="#" className="hover:text-indigo-600">Teams</a></li>
              <li><a href="#" className="hover:text-indigo-600">Enterprise</a></li>
            </ul>
          </div>

          <div>
            <div className="font-bold text-slate-900 mb-3">Use cases</div>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-indigo-600">Short Video Queue</a></li>
              <li><a href="#" className="hover:text-indigo-600">Multi-Channel</a></li>
              <li><a href="#" className="hover:text-indigo-600">Reels Schedule</a></li>
            </ul>
          </div>

          <div>
            <div className="font-bold text-slate-900 mb-3">Resources</div>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-indigo-600">Blog</a></li>
              <li><a href="#" className="hover:text-indigo-600">Help Center</a></li>
              <li><a href="#" className="hover:text-indigo-600">Developers</a></li>
            </ul>
          </div>

          <div>
            <div className="font-bold text-slate-900 mb-3">Company</div>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-indigo-600">About Us</a></li>
              <li><a href="#" className="hover:text-indigo-600">Careers</a></li>
              <li><a href="#" className="hover:text-indigo-600">Contact</a></li>
            </ul>
          </div>

          <div>
            <div className="font-bold text-slate-900 mb-3">Download</div>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-indigo-600">Desktop</a></li>
              <li><a href="#" className="hover:text-indigo-600">Mobile</a></li>
            </ul>
          </div>

          <div>
            <div className="font-bold text-slate-900 mb-3">Support</div>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-indigo-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-indigo-600">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500">
          <span>Copyright © 2026 AutoPost, Inc. All rights reserved.</span>
          <div className="flex space-x-4 mt-2 sm:mt-0">
            <a href="#" className="hover:text-slate-800">Your Privacy Choices</a>
            <a href="#" className="hover:text-slate-800">Cookie Preferences</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
