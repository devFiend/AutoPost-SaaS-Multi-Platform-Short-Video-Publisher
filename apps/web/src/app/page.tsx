'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  animate,
} from 'framer-motion';
import {
  Share2,
  ArrowRight,
  Video,
  Calendar,
  Zap,
  Check,
  ChevronDown,
  Shield,
  Repeat2,
  Layers,
  Play,
  Sparkles,
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react';

// ── Real brand SVG icons ──
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.79a8.18 8.18 0 004.79 1.54V6.88a4.85 4.85 0 01-1.02-.19z"/>
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

const PLATFORM_ICONS: Record<string, React.FC<{ className?: string; style?: React.CSSProperties }>> = {
  TikTok: TikTokIcon,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  YouTube: YouTubeIcon,
};

const PLATFORM_COLORS: Record<string, { icon: string; bg: string; text: string }> = {
  TikTok:    { icon: '#ff0050', bg: '#fff0f3', text: '#cc0040' },
  Instagram: { icon: '#e1306c', bg: '#fff0f5', text: '#b02456' },
  Facebook:  { icon: '#1877f2', bg: '#f0f5ff', text: '#1055c4' },
  YouTube:   { icon: '#ff0000', bg: '#fff0f0', text: '#cc0000' },
};

// ── Motion helpers ──

const easeOut = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

const staggerParent = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: easeOut, delay }}
    >
      {children}
    </motion.div>
  );
}

// Animated number counter that plays once it scrolls into view
function Counter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) return;
    const match = value.match(/[\d.]+/);
    const numeric = match ? parseFloat(match[0]) : 0;
    const prefix = value.split(match?.[0] ?? '')[0] ?? '';
    const suffix = value.slice((prefix + (match?.[0] ?? '')).length);
    const controls = animate(0, numeric, {
      duration: 1.6,
      ease: easeOut,
      onUpdate(v) {
        const isInt = Number.isInteger(numeric);
        setDisplay(`${prefix}${isInt ? Math.round(v) : v.toFixed(1)}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

// Magnetic wrapper — button drifts toward the cursor within a small radius
function Magnetic({ children, strength = 18 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 15, mass: 0.4 });
  const y = useSpring(0, { stiffness: 200, damping: 15, mass: 0.4 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set((relX / rect.width) * strength);
    y.set((relY / rect.height) * strength);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const faqs = [
    { q: 'How do I connect my social accounts?', a: 'AutoPost uses official OAuth 2.0 flows for every platform. Click "Connect" next to TikTok, Instagram, Facebook, or YouTube and authorize access — we only request publishing permissions, nothing else.' },
    { q: 'Can I customize captions per platform?', a: 'Yes. You can set a base caption that gets distributed everywhere, then override it per platform. YouTube gets a custom title, TikTok gets its own caption, etc. Hashtags are managed separately.' },
    { q: 'What happens if a platform goes down or rate-limits me?', a: 'AutoPost isolates failures. If one network rejects a post, all others continue publishing on schedule. Failed destinations are queued for retry with one click.' },
    { q: 'Is there a free plan?', a: 'Yes — individuals can get started completely free with up to 4 connected accounts. Paid plans unlock advanced scheduling, analytics, and multi-user workspaces.' },
  ];

  // Hero parallax on scroll
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);

  // Dashboard preview 3D tilt on mouse move
  const tiltX = useSpring(0, { stiffness: 150, damping: 20 });
  const tiltY = useSpring(0, { stiffness: 150, damping: 20 });
  function handleTiltMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(px * 10);
    tiltX.set(py * -10);
  }
  function handleTiltLeave() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-teal-600 selection:text-white overflow-x-hidden" style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif" }}>

      {/* ─── NAV ─── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: easeOut }}
        className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl"
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2.5 group">
            <motion.div
              whileHover={{ rotate: 12, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 300, damping: 10 }}
              className="h-8 w-8 rounded-xl bg-teal-600 flex items-center justify-center shadow-sm shadow-teal-600/30"
            >
              <Share2 className="h-4 w-4 text-white" />
            </motion.div>
            <span className="text-base font-extrabold tracking-tight text-slate-900">AutoPost</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1">
            {[
              { label: 'Features', href: '#features' },
              { label: 'How it works', href: '#how' },
              { label: 'Pricing', href: '#pricing' },
              { label: 'FAQ', href: '#faq' },
            ].map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                whileHover={{ y: -2 }}
                className="relative px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-50 transition-colors group"
              >
                {item.label}
                <motion.span className="absolute left-4 right-4 -bottom-0.5 h-0.5 bg-teal-500 rounded-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </motion.a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-2">
            <Link href="/login" className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 rounded-xl hover:bg-slate-50 transition-all">
              Log in
            </Link>
            <Magnetic strength={10}>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link href="/register" className="px-4 py-2 rounded-xl text-sm font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-sm shadow-teal-600/20 transition-colors block">
                  Get started free
                </Link>
              </motion.div>
            </Magnetic>
          </div>

          {/* Mobile menu toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }} className="block">
                  <X className="w-5 h-5" />
                </motion.span>
              ) : (
                <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }} className="block">
                  <Menu className="w-5 h-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: easeOut }}
              className="md:hidden border-t border-slate-100 bg-white px-6 py-4 space-y-1 overflow-hidden"
            >
              {['Features', 'How it works', 'Pricing', 'FAQ'].map((item, i) => (
                <motion.a
                  key={item}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="block px-4 py-2.5 text-sm font-semibold text-slate-700 rounded-xl hover:bg-slate-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </motion.a>
              ))}
              <div className="flex space-x-2 pt-2 border-t border-slate-100 mt-2">
                <Link href="/login" className="flex-1 text-center px-4 py-2.5 text-sm font-semibold text-slate-700 border border-slate-200 rounded-xl hover:bg-slate-50">Log in</Link>
                <Link href="/register" className="flex-1 text-center px-4 py-2.5 text-sm font-bold text-white bg-teal-600 rounded-xl">Get started</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ─── HERO ─── */}
      <motion.section ref={heroRef} style={{ opacity: heroOpacity }} className="relative pt-24 pb-20 px-6 overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:56px_56px] opacity-60 pointer-events-none" />
        {/* Teal radial glow — breathing + parallax */}
        <motion.div
          style={{ scale: glowScale, y: heroY }}
          animate={{ opacity: [0.55, 0.85, 0.55] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-radial from-teal-100/70 via-transparent to-transparent rounded-full blur-3xl pointer-events-none"
        />

        {/* Floating ambient dots */}
        {[
          { top: '12%', left: '8%', size: 10, delay: 0 },
          { top: '28%', left: '88%', size: 14, delay: 0.6 },
          { top: '68%', left: '5%', size: 8, delay: 1.2 },
          { top: '75%', left: '92%', size: 12, delay: 1.8 },
        ].map((dot, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-teal-400/40 pointer-events-none hidden md:block"
            style={{ top: dot.top, left: dot.left, width: dot.size, height: dot.size }}
            animate={{ y: [0, -18, 0], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: dot.delay }}
          />
        ))}

        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate="show"
          className="relative max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-teal-200 bg-teal-50 text-teal-700 text-xs font-bold mb-8 shadow-sm"
          >
            <motion.span animate={{ rotate: [0, 15, -10, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>
              <Sparkles className="w-3.5 h-3.5" />
            </motion.span>
            <span>Multi-platform publishing made effortless</span>
          </motion.div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.06] mb-6">
            <motion.span variants={fadeUp} className="inline-block mr-4">Upload once.</motion.span>
            <span className="relative inline-block">
              <motion.span
                variants={fadeUp}
                className="relative z-10 text-teal-600 inline-block"
              >
                Publish everywhere.
              </motion.span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: easeOut, delay: 0.9 }}
                className="absolute bottom-1 left-0 right-0 h-3 bg-teal-100 rounded-sm -z-0 opacity-60 origin-left"
              />
            </span>
          </h1>

          <motion.p variants={fadeUp} className="text-lg sm:text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed mb-10">
            AutoPost distributes your short-form videos to TikTok, Instagram, Facebook & YouTube simultaneously — with custom captions, smart scheduling, and automatic retries.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Magnetic>
              <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link href="/register" className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-3.5 rounded-2xl text-base font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-600/25 transition-colors">
                  <span>Start for free</span>
                  <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}>
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </Link>
              </motion.div>
            </Magnetic>
            <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link href="/login" className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-3.5 rounded-2xl text-base font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                <Play className="w-4 h-4 text-teal-600" />
                <span>See a demo</span>
              </Link>
            </motion.div>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-5 text-xs text-slate-400 font-medium">No credit card required · Free forever plan available</motion.p>
        </motion.div>

        {/* ── Dashboard Preview Mockup ── */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: easeOut, delay: 0.5 }}
          style={{ perspective: 1400 }}
          className="relative max-w-5xl mx-auto mt-16"
        >
          {/* Glow behind card */}
          <div className="absolute -inset-4 bg-gradient-to-b from-teal-600/10 to-transparent rounded-3xl blur-2xl pointer-events-none" />

          <motion.div
            onMouseMove={handleTiltMove}
            onMouseLeave={handleTiltLeave}
            style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
            className="relative bg-white border border-slate-200 rounded-2xl shadow-2xl shadow-slate-900/10 overflow-hidden"
          >
            {/* Fake browser chrome */}
            <div className="flex items-center space-x-1.5 px-4 py-3 border-b border-slate-100 bg-slate-50">
              <div className="h-3 w-3 rounded-full bg-rose-400" />
              <div className="h-3 w-3 rounded-full bg-amber-400" />
              <div className="h-3 w-3 rounded-full bg-emerald-400" />
              <div className="mx-auto flex items-center space-x-2 px-3 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-medium text-slate-500">
                <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.6, repeat: Infinity }} className="w-2 h-2 rounded-full bg-teal-500" />
                <span>app.autopost.io/dashboard</span>
              </div>
            </div>

            {/* Fake Dashboard UI */}
            <div className="flex h-[340px] bg-slate-100">
              {/* Sidebar */}
              <div className="w-[180px] bg-white border-r border-slate-100 p-4 flex flex-col justify-between flex-shrink-0">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-teal-50 border border-teal-100">
                    <div className="w-3.5 h-3.5 rounded bg-teal-600" />
                    <span className="text-[11px] font-bold text-teal-700">Dashboard</span>
                  </div>
                  {['Create Post', 'Accounts', 'History'].map((item) => (
                    <div key={item} className="flex items-center space-x-2 px-3 py-2 rounded-xl hover:bg-slate-50">
                      <div className="w-3.5 h-3.5 rounded bg-slate-200" />
                      <span className="text-[11px] font-semibold text-slate-500">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center space-x-2 p-2 rounded-xl bg-slate-50">
                  <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center">
                    <span className="text-[8px] font-bold text-teal-700">YA</span>
                  </div>
                  <div>
                    <div className="text-[9px] font-bold text-slate-800">Young Alaska</div>
                    <div className="text-[8px] text-slate-400">Creator</div>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 p-5 overflow-hidden">
                {/* Teal Hero Banner */}
                <div className="rounded-xl bg-gradient-to-r from-teal-700 to-teal-500 p-4 mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-teal-200 font-medium">Total Published</div>
                    <div className="text-2xl font-extrabold text-white">47 Posts</div>
                    <div className="text-[10px] text-teal-300 font-medium mt-0.5">92% success rate</div>
                  </div>
                  <div className="flex space-x-1.5">
                    {['Add Post', 'Export'].map((btn) => (
                      <div key={btn} className="px-2.5 py-1 rounded-lg bg-white/15 text-white text-[10px] font-bold border border-white/20">{btn}</div>
                    ))}
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { label: 'Networks', val: '4', trend: '+16%', up: true },
                    { label: 'Scheduled', val: '2', trend: '-8%', up: false },
                    { label: 'Published', val: '11', trend: '+35%', up: true },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9 + i * 0.12, duration: 0.5 }}
                      className="bg-white rounded-xl border border-slate-100 p-3"
                    >
                      <div className="text-[10px] font-bold text-teal-600 uppercase tracking-wider">{stat.label}</div>
                      <div className="flex items-baseline space-x-1 mt-1">
                        <span className="text-base font-extrabold text-slate-900">{stat.val}</span>
                        <span className={`text-[9px] font-bold ${stat.up ? 'text-teal-600' : 'text-rose-500'}`}>{stat.trend}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Activity table */}
                <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
                  <div className="grid grid-cols-4 px-3 py-2 border-b border-slate-50 text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                    <span>POST</span><span>DATE</span><span>STATUS</span><span>PLATFORMS</span>
                  </div>
                  {[
                    { name: 'Gameplay clutch #efootball', date: 'Aug 14', status: 'Published', color: 'teal' },
                    { name: 'Top 5 creator tips #viral', date: 'Aug 13', status: 'Partial', color: 'amber' },
                  ].map((row) => (
                    <div key={row.name} className="grid grid-cols-4 px-3 py-2.5 items-center border-b border-slate-50 last:border-0">
                      <span className="text-[10px] font-semibold text-slate-700 truncate pr-2">{row.name}</span>
                      <span className="text-[10px] text-slate-400">{row.date}</span>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full w-fit ${row.color === 'teal' ? 'bg-teal-50 text-teal-700' : 'bg-amber-50 text-amber-700'}`}>{row.status}</span>
                      <div className="flex space-x-1">
                        {(['TikTok','Instagram','Facebook','YouTube'] as const).map((name) => {
                          const Icon = PLATFORM_ICONS[name];
                          const cfg = PLATFORM_COLORS[name];
                          return <Icon key={name} className="w-3 h-3" style={{ color: cfg.icon }} />;
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* ─── PLATFORM LOGOS BAR ─── */}
      <section className="py-14 px-6 border-y border-slate-100 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Publish to all major platforms in one click</p>
          </Reveal>
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { name: 'TikTok', description: 'Short-form video up to 10 min' },
              { name: 'Instagram', description: 'Reels & Stories support' },
              { name: 'Facebook', description: 'Pages & Group publishing' },
              { name: 'YouTube', description: 'Shorts auto-captioning' },
            ].map((p) => {
              const Icon = PLATFORM_ICONS[p.name as keyof typeof PLATFORM_ICONS];
              const cfg = PLATFORM_COLORS[p.name as keyof typeof PLATFORM_COLORS];
              return (
                <motion.div
                  key={p.name}
                  variants={fadeUp}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col items-center text-center space-y-2 hover:border-slate-300 hover:shadow-md hover:shadow-slate-100 transition-[border-color,box-shadow] group"
                >
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, -6, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="h-12 w-12 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: cfg.bg }}
                  >
                    <Icon className="h-6 w-6" style={{ color: cfg.icon }} />
                  </motion.div>
                  <div className="text-sm font-bold text-slate-900">{p.name}</div>
                  <div className="text-[11px] text-slate-400 font-medium leading-snug">{p.description}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─── FEATURES BENTO GRID ─── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-16">
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-3">Why AutoPost</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Everything you need to<br />grow across every platform
            </h2>
          </Reveal>

          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {/* Large left card */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="md:col-span-2 bg-white border border-slate-200 rounded-3xl p-8 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-50 transition-[border-color,box-shadow] group"
            >
              <motion.div whileHover={{ rotate: 10, scale: 1.1 }} className="h-11 w-11 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center mb-5">
                <Zap className="w-5 h-5 text-teal-600" />
              </motion.div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">One upload, all platforms</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6">
                Select your video once. AutoPost handles the encoding, metadata, and API calls for every destination simultaneously — not sequentially.
              </p>
              {/* Mini visual */}
              <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="h-10 w-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                    <Video className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">gameplay_clip_final.mp4</div>
                    <div className="text-[10px] text-slate-400 font-medium">48.2 MB · Uploading to 4 destinations…</div>
                  </div>
                  <div className="ml-auto">
                    <div className="text-xs font-bold text-teal-600">100%</div>
                  </div>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: easeOut, delay: 0.3 }}
                    className="h-full bg-gradient-to-r from-teal-600 to-teal-400 rounded-full w-full origin-left"
                  />
                </div>
                <div className="flex items-center space-x-2 mt-3">
                  {(['TikTok','Instagram','Facebook','YouTube'] as const).map((name, i) => {
                    const Icon = PLATFORM_ICONS[name];
                    const cfg = PLATFORM_COLORS[name];
                    return (
                      <motion.div
                        key={name}
                        initial={{ opacity: 0, scale: 0.6 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.9 + i * 0.12, type: 'spring', stiffness: 260, damping: 14 }}
                        className="flex items-center space-x-1 text-[9px] font-bold px-2 py-1 rounded-full bg-white border border-slate-100"
                      >
                        <Icon className="w-2.5 h-2.5" style={{ color: cfg.icon }} />
                        <span className="text-slate-600">{name} ✓</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Right top card */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="bg-white border border-slate-200 rounded-3xl p-8 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-50 transition-[border-color,box-shadow]"
            >
              <motion.div whileHover={{ rotate: -10, scale: 1.1 }} className="h-11 w-11 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center mb-5">
                <Layers className="w-5 h-5 text-purple-600" />
              </motion.div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">Per-platform captions</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                Set a base caption and override it for any platform. YouTube gets a title, TikTok gets trending hashtags, Instagram gets emojis.
              </p>
            </motion.div>

            {/* Bottom left */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="bg-white border border-slate-200 rounded-3xl p-8 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-50 transition-[border-color,box-shadow]"
            >
              <motion.div whileHover={{ rotate: 10, scale: 1.1 }} className="h-11 w-11 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center mb-5">
                <Calendar className="w-5 h-5 text-amber-600" />
              </motion.div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">Smart scheduling</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                Pick any date and time, set your timezone. AutoPost delivers exactly when you want — even at 3 AM.
              </p>
            </motion.div>

            {/* Bottom middle */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="bg-white border border-slate-200 rounded-3xl p-8 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-50 transition-[border-color,box-shadow]"
            >
              <motion.div whileHover={{ rotate: -10, scale: 1.1 }} className="h-11 w-11 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center mb-5">
                <Repeat2 className="w-5 h-5 text-rose-600" />
              </motion.div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">Automatic retry</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                API failure? Rate limit? AutoPost isolates the error and retries automatically — or lets you trigger it manually.
              </p>
            </motion.div>

            {/* Bottom right */}
            <motion.div
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-3xl p-8 text-white relative overflow-hidden"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1], rotate: [0, 20, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"
              />
              <motion.div whileHover={{ rotate: 10, scale: 1.1 }} className="h-11 w-11 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center mb-5">
                <Shield className="w-5 h-5 text-white" />
              </motion.div>
              <h3 className="text-xl font-extrabold text-white mb-2">Official OAuth only</h3>
              <p className="text-sm text-teal-200 font-medium leading-relaxed">
                We never store your passwords. Every platform connection uses official OAuth 2.0 — revocable at any time.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how" className="py-24 px-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-16">
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-3">Simple workflow</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              From upload to everywhere<br />in 3 steps
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line — draws in on scroll */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: easeOut, delay: 0.3 }}
              className="hidden md:block absolute top-10 h-px bg-gradient-to-r from-teal-200 to-teal-200 origin-left"
              style={{ left: '16.67%', right: '16.67%' }}
            />

            {[
              { step: '01', icon: Video, title: 'Upload your video', desc: 'Drop your vertical video. We support MP4, MOV, and WEBM up to 500 MB. Upload once, use everywhere.', color: 'teal' },
              { step: '02', icon: Sparkles, title: 'Compose & customize', desc: 'Write your base caption, add hashtags, then override per platform. Preview exactly how each post will look.', color: 'purple' },
              { step: '03', icon: Zap, title: 'Publish or schedule', desc: 'Hit publish now or pick any future date and time. We handle the API calls, retries, and delivery confirmations.', color: 'amber' },
            ].map((item, i) => {
              const Icon = item.icon;
              const colors: Record<string, string> = { teal: 'bg-teal-50 border-teal-100 text-teal-600', purple: 'bg-purple-50 border-purple-100 text-purple-600', amber: 'bg-amber-50 border-amber-100 text-amber-600' };
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, ease: easeOut, delay: i * 0.18 }}
                  className="relative flex flex-col items-center text-center space-y-4"
                >
                  <motion.div
                    whileHover={{ scale: 1.12, rotate: [0, -8, 8, 0] }}
                    transition={{ duration: 0.5 }}
                    className={`h-20 w-20 rounded-3xl border-2 flex items-center justify-center ${colors[item.color]}`}
                  >
                    <Icon className="w-8 h-8" />
                  </motion.div>
                  <div className="text-[11px] font-extrabold text-slate-300 tracking-widest uppercase">{item.step}</div>
                  <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-xs">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-16">
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-3">Pricing</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-base text-slate-500 font-medium">Start free. Scale when you need to.</p>
          </Reveal>

          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                name: 'Free',
                price: '$0',
                period: 'forever',
                desc: 'Perfect for solo creators getting started.',
                cta: 'Get started free',
                ctaStyle: 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-800',
                features: ['4 connected accounts', '10 posts per month', 'Basic scheduling', 'Manual retry on failures'],
                highlight: false,
              },
              {
                name: 'Pro',
                price: '$12',
                period: 'per month',
                desc: 'For creators serious about growth.',
                cta: 'Start 30-day trial',
                ctaStyle: 'bg-teal-600 hover:bg-teal-700 text-white shadow-lg shadow-teal-600/20',
                features: ['Unlimited accounts', 'Unlimited posts', 'Smart queue scheduling', 'Automatic retries', 'Analytics dashboard', 'Priority support'],
                highlight: true,
              },
              {
                name: 'Team',
                price: '$15k',
                period: 'per year',
                desc: 'For media agencies and large teams.',
                cta: 'Contact sales',
                ctaStyle: 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-800',
                features: ['Everything in Pro', 'Multiple workspaces', 'Team member access', 'SSO & admin controls', 'SLA guarantee', 'Dedicated CSM'],
                highlight: false,
              },
            ].map((plan) => (
              <motion.div
                key={plan.name}
                variants={fadeUp}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className={`relative rounded-3xl p-8 flex flex-col ${
                  plan.highlight
                    ? 'bg-teal-600 text-white border-2 border-teal-500 shadow-2xl shadow-teal-600/20'
                    : 'bg-white border border-slate-200 hover:border-slate-300'
                } transition-[border-color]`}
              >
                {plan.highlight && (
                  <>
                    <motion.div
                      animate={{ opacity: [0.4, 0.9, 0.4] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute -inset-px rounded-3xl bg-gradient-to-b from-teal-300/40 to-transparent -z-10 blur-md"
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.9 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4, type: 'spring', stiffness: 260, damping: 16 }}
                      className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-teal-800 text-teal-100 text-[10px] font-extrabold uppercase tracking-widest shadow-sm"
                    >
                      Most popular
                    </motion.div>
                  </>
                )}
                <div className={`text-sm font-extrabold mb-1 ${plan.highlight ? 'text-teal-200' : 'text-slate-500'}`}>{plan.name}</div>
                <div className="flex items-baseline space-x-1 mb-1">
                  <span className={`text-4xl font-extrabold ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>{plan.price}</span>
                  <span className={`text-xs font-medium ${plan.highlight ? 'text-teal-300' : 'text-slate-400'}`}>/ {plan.period}</span>
                </div>
                <p className={`text-xs font-medium mb-6 ${plan.highlight ? 'text-teal-200' : 'text-slate-500'}`}>{plan.desc}</p>
                <Magnetic strength={8}>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link href="/register" className={`w-full text-center py-3 rounded-2xl text-sm font-bold mb-8 transition-colors block ${plan.ctaStyle}`}>
                      {plan.cta}
                    </Link>
                  </motion.div>
                </Magnetic>
                <ul className="space-y-3 flex-1">
                  {plan.features.map((f, i) => (
                    <motion.li
                      key={f}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06 }}
                      className="flex items-center space-x-2.5"
                    >
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${plan.highlight ? 'bg-white/20' : 'bg-teal-50 border border-teal-100'}`}>
                        <Check className={`w-2.5 h-2.5 ${plan.highlight ? 'text-white' : 'text-teal-600'}`} />
                      </div>
                      <span className={`text-xs font-medium ${plan.highlight ? 'text-teal-100' : 'text-slate-600'}`}>{f}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── STATS BANNER ─── */}
      <section className="py-20 px-6 bg-slate-900 relative overflow-hidden">
        <motion.div
          animate={{ x: ['-10%', '10%', '-10%'] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-teal-600/10 rounded-full blur-3xl pointer-events-none"
        />
        <div className="max-w-5xl mx-auto relative">
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { val: '4', label: 'Platforms supported' },
              { val: '1M+', label: 'Videos published' },
              { val: '99.9%', label: 'Uptime SLA' },
              { val: '<3s', label: 'Average publish time' },
            ].map((stat) => (
              <motion.div key={stat.label} variants={fadeUp}>
                <div className="text-4xl font-extrabold text-white mb-1">
                  <Counter value={stat.val} />
                </div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" className="py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <Reveal className="text-center mb-14">
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-3">FAQ</p>
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">Common questions</h2>
          </Reveal>
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="space-y-3"
          >
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className={`border rounded-2xl overflow-hidden ${isOpen ? 'border-teal-200 bg-teal-50' : 'border-slate-200 bg-white hover:border-slate-300'} transition-colors`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="text-sm font-bold text-slate-900 pr-4">{faq.q}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: easeOut }}
                      className={`h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 ${isOpen ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-500'}`}
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: easeOut }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-sm text-slate-600 font-medium leading-relaxed border-t border-teal-100 pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─── FINAL CTA BANNER ─── */}
      <section className="py-8 px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="relative bg-gradient-to-br from-teal-700 via-teal-600 to-teal-500 rounded-3xl p-12 text-center overflow-hidden"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 15, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none"
              />
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full translate-y-1/3 -translate-x-1/4 pointer-events-none"
              />
              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
                  Ready to post smarter?
                </h2>
                <p className="text-teal-200 font-medium mb-8 max-w-lg mx-auto">
                  Join thousands of creators publishing to every platform simultaneously. Free to start, no credit card needed.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Magnetic strength={12}>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
                      <Link href="/register" className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-2xl text-base font-bold text-teal-700 bg-white hover:bg-teal-50 shadow-lg transition-colors">
                        <span>Create free account</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  </Magnetic>
                  <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                    <Link href="/login" className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-2xl text-base font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors">
                      <span>Sign in</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-slate-100 bg-white py-14 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 sm:col-span-2">
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="h-8 w-8 rounded-xl bg-teal-600 flex items-center justify-center">
                  <Share2 className="h-4 w-4 text-white" />
                </div>
                <span className="text-base font-extrabold text-slate-900">AutoPost</span>
              </Link>
              <p className="text-xs text-slate-400 font-medium leading-relaxed max-w-xs">
                The smarter way to distribute short-form video content across every social platform.
              </p>
              <div className="flex space-x-2 mt-5">
                {(['TikTok', 'Instagram', 'Facebook', 'YouTube'] as const).map((name) => {
                  const Icon = PLATFORM_ICONS[name];
                  const cfg = PLATFORM_COLORS[name];
                  return (
                    <motion.div
                      key={name}
                      whileHover={{ scale: 1.18, y: -2 }}
                      className="h-8 w-8 rounded-xl flex items-center justify-center cursor-pointer transition-colors"
                      style={{ backgroundColor: cfg.bg }}
                    >
                      <Icon className="w-4 h-4" style={{ color: cfg.icon }} />
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {[
              { heading: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Status'] },
              { heading: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
              { heading: 'Legal', links: ['Privacy Policy', 'Terms', 'Cookie Policy'] },
            ].map((col) => (
              <div key={col.heading}>
                <div className="text-xs font-extrabold text-slate-900 uppercase tracking-widest mb-4">{col.heading}</div>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-xs font-medium text-slate-500 hover:text-teal-600 transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 font-medium">
            <span>© 2026 AutoPost Inc. All rights reserved.</span>
            <div className="flex items-center space-x-1.5 mt-2 sm:mt-0">
              <motion.div animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.8, repeat: Infinity }} className="w-2 h-2 rounded-full bg-teal-500" />
              <span>All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
