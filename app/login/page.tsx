'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, Eye, EyeOff, ArrowLeft, Loader2, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { addActivity } from '@/lib/activity-store';
import { getSettings, getAdminPassword } from '@/lib/settings-store';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    // If already logged in, redirect
    if (localStorage.getItem('isAdminLoggedIn') === 'true') {
      router.replace('/admin');
    }

    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
    });

    return () => ctx.revert();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const settings = getSettings();
    const adminPassword = getAdminPassword();

    if (email === settings.admin_email && password === adminPassword) {
      setSuccess(true);
      setLoading(false);
      
      // Save login state
      if (typeof window !== 'undefined') {
        localStorage.setItem('isAdminLoggedIn', 'true');
        addActivity({
          type: 'login',
          title: 'Admin login berhasil',
          description: 'Admin berhasil masuk ke panel administrasi.',
        });
      }

      // Redirect after showing success
      setTimeout(() => router.push('/admin'), 1500);
    } else {
      setLoading(false);
      setError('Email atau password salah. Gunakan akun demo yang tertera di bawah.');
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-10 text-center max-w-sm w-full">
          <div className="w-20 h-20 mx-auto bg-green-50 rounded-full flex items-center justify-center mb-6">
            <CheckCircle size={48} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Login Berhasil!</h2>
          <p className="text-slate-500 text-sm">Mengalihkan ke dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-[0.05] z-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-400/10 rounded-full blur-3xl -mr-64 -mt-64 z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-400/10 rounded-full blur-3xl -ml-48 -mb-48 z-0 pointer-events-none" />

      <div className="relative z-50 w-full max-w-md">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-white/60 hover:text-white transition mb-8 text-sm"
        >
          <ArrowLeft size={16} /> Kembali ke Beranda
        </Link>

        {/* Login card */}
        <div ref={cardRef} className="rounded-3xl shadow-2xl p-8 md:p-10 border border-white/20" style={{ backgroundColor: '#ffffff' }}>
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-white/20 overflow-hidden p-1" style={{ backgroundColor: '#ffffff' }}>
              <img src="/images/logo-sukalaksana.png" alt="Logo Desa" className="w-full h-full object-contain" />
            </div>
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Masuk Admin</h1>
            <p className="text-slate-500 text-sm">Panel administrasi Desa Sukalaksana</p>
          </div>

          {/* Demo credentials notice */}
          {/*<div className="border border-green-200 rounded-xl p-4 mb-6" style={{ backgroundColor: '#f0fdf4' }}>
            //<p className="text-green-800 text-xs font-bold uppercase tracking-wider mb-2">🔑 Akun Demo</p>
            <div className="flex flex-col gap-1 text-sm">
              <div className="flex justify-between">
                <span className="text-green-700">Email:</span>
                <code className="px-2 py-0.5 rounded text-green-900 font-mono text-xs" style={{ backgroundColor: '#dcfce7' }}>{DEMO_EMAIL}</code>
              </div>
              <div className="flex justify-between">
                <span className="text-green-700">Password:</span>
                <code className="px-2 py-0.5 rounded text-green-900 font-mono text-xs" style={{ backgroundColor: '#dcfce7' }}>{DEMO_PASSWORD}</code>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@desadigital.id"
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800 placeholder:text-slate-400"
                style={{ backgroundColor: '#ffffff' }}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800 placeholder:text-slate-400 pr-12"
                  style={{ backgroundColor: '#ffffff' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition p-1"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="border border-red-200 rounded-xl p-3 text-red-600 text-sm" style={{ backgroundColor: '#fef2f2' }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 text-white rounded-xl font-bold text-lg hover:brightness-90 transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
              style={{ backgroundColor: '#16a34a' }}
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" /> Masuk...
                </>
              ) : (
                'Masuk'
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-slate-400 text-xs mt-8">
            Hanya untuk perangkat desa yang terdaftar.
          </p>
        </div>
      </div>
    </div>
  );
}
