import Link from 'next/link';
import { ArrowRight, Video, Share2, Calendar, ShieldCheck, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      {/* Navigation */}
      <header className="border-b border-slate-800/80 backdrop-blur-md sticky top-0 z-50 bg-[#090d16]/80">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-[2px] shadow-lg shadow-indigo-500/20">
              <div className="h-full w-full bg-[#090d16] rounded-[10px] flex items-center justify-center">
                <Share2 className="h-5 w-5 text-indigo-400" />
              </div>
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              AutoPost
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/login"
              className="text-sm font-semibold text-slate-300 hover:text-white px-4 py-2 rounded-lg transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="gradient-button text-sm font-medium text-white px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-500/25 flex items-center space-x-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative pt-24 pb-20 px-6 max-w-7xl mx-auto text-center">
          <div className="absolute inset-0 -z-10 flex items-center justify-center">
            <div className="h-[400px] w-[600px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/20 to-pink-600/10 blur-[120px] rounded-full" />
          </div>

          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-card border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-8">
            <Zap className="w-3.5 h-3.5 text-indigo-400" />
            <span>Multi-Platform Social Auto-Publisher</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-100 max-w-4xl mx-auto leading-[1.15]">
            Upload Once. <br />
            <span className="gradient-text">Publish Everywhere Simultaneously.</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Distribute your short-form videos across TikTok, Instagram Reels, Facebook Reels, and YouTube Shorts from one unified dashboard.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="gradient-button w-full sm:w-auto text-base font-semibold text-white px-8 py-4 rounded-xl shadow-xl shadow-indigo-500/30 flex items-center justify-center space-x-2"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto glass-card-interactive text-base font-semibold text-slate-200 px-8 py-4 rounded-xl text-center"
            >
              Explore Dashboard
            </Link>
          </div>

          {/* Social Platform Badges */}
          <div className="mt-16 pt-8 border-t border-slate-800/60 max-w-3xl mx-auto flex items-center justify-center gap-8 text-slate-400 text-sm font-medium">
            <span className="flex items-center space-x-2 hover:text-[#ff0050] transition-colors">
              <span className="h-2 w-2 rounded-full bg-[#ff0050]" />
              <span>TikTok</span>
            </span>
            <span className="flex items-center space-x-2 hover:text-[#e1306c] transition-colors">
              <span className="h-2 w-2 rounded-full bg-[#e1306c]" />
              <span>Instagram Reels</span>
            </span>
            <span className="flex items-center space-x-2 hover:text-[#1877f2] transition-colors">
              <span className="h-2 w-2 rounded-full bg-[#1877f2]" />
              <span>Facebook Reels</span>
            </span>
            <span className="flex items-center space-x-2 hover:text-[#ff0000] transition-colors">
              <span className="h-2 w-2 rounded-full bg-[#ff0000]" />
              <span>YouTube Shorts</span>
            </span>
          </div>
        </section>

        {/* Feature Cards Grid */}
        <section className="py-16 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-8 rounded-2xl border border-slate-800">
              <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6">
                <Video className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Smart Media Pipeline</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Automatic video inspection, duration checks, resolution validation, and thumbnail generation tailored for each social network.
              </p>
            </div>

            <div className="glass-card p-8 rounded-2xl border border-slate-800">
              <div className="h-12 w-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Flexible Scheduling</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Schedule posts ahead of time in your local timezone. Reliable background worker queues deliver content exactly on schedule.
              </p>
            </div>

            <div className="glass-card p-8 rounded-2xl border border-slate-800">
              <div className="h-12 w-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Failure Isolation</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Independent platform publishing guarantees that an API error on one channel never stops your successful posts on others.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 px-6 text-center text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© 2026 AutoPost SaaS. All rights reserved.</span>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Documentation</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
