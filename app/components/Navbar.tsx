'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, UserCircle } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/profil', label: 'Profil' },
  { href: '/info-grafis', label: 'Info Grafis' },
  { href: '/layanan', label: 'Layanan' },
  { href: '/berita', label: 'Berita' },
  { href: '/belanja', label: 'Belanja' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navBg = scrolled
    ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-black/[0.03] border-b border-slate-200/80'
    : 'bg-transparent';

  const textColor = scrolled
    ? 'text-slate-700'
    : 'text-white';

  const logoColor = scrolled
    ? 'text-green-700'
    : 'text-white';

  // Hide Navbar entirely on login page and admin pages
  if (pathname === '/login' || pathname.startsWith('/admin')) return null;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-500 ${navBg} ${scrolled ? 'py-3' : 'py-5'}`}>
      <div className={`container mx-auto flex items-center justify-between px-4 lg:px-8 transition-opacity duration-300 ${mobileOpen ? 'opacity-0 md:opacity-100' : 'opacity-100'}`}>
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 font-bold text-xl group z-50">
          <div className={`w-10 h-10 md:w-11 md:h-11 rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-105 overflow-hidden ${scrolled ? 'bg-white shadow-green-500/25' : 'bg-white/90 backdrop-blur-sm border border-white/30'}`}>
            <img src="/images/logo-sukalaksana.png" alt="Logo Desa" className="w-full h-full object-contain p-1" />
          </div>
          <span className={`transition-colors duration-300 hidden md:block font-bold ${logoColor}`}>
            Desa Sukalaksana
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  isActive
                    ? scrolled
                      ? 'bg-green-50 text-green-700 font-semibold'
                      : 'bg-white/20 text-white backdrop-blur-sm font-semibold'
                    : scrolled
                      ? 'text-slate-600 hover:text-green-700 hover:bg-green-50/80'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {/* Admin Login Icon */}
          <a
            href="/login"
            className={`p-2 rounded-full transition-all duration-300 ${
              scrolled
                ? 'text-slate-500 hover:text-green-700 hover:bg-green-50'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
            title="Masuk Admin"
          >
            <UserCircle size={22} strokeWidth={1.5} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(true)}
          className={`md:hidden p-2.5 rounded-xl transition-all z-50 relative ${
            scrolled
              ? 'text-slate-700 hover:bg-slate-100'
              : 'text-white hover:bg-white/10'
          }`}
          aria-label="Open Menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 h-[100dvh] w-screen z-50 md:hidden transition-all duration-500 ease-in-out ${
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-slate-900/10 backdrop-blur-sm transition-opacity duration-500 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileOpen(false)}
        />

        {/* Floating Pill Header */}
        <div
          className={`absolute top-4 left-4 right-4 bg-white rounded-full shadow-2xl p-2 flex justify-between items-center transition-all duration-500 delay-75 ${
            mobileOpen ? 'translate-y-0 opacity-100' : '-translate-y-12 opacity-0'
          }`}
        >
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden border border-slate-200">
            <img src="/images/logo-sukalaksana.png" alt="Logo Desa" className="w-full h-full object-contain p-1" />
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white hover:scale-105 transition-transform"
          >
            <X size={18} strokeWidth={2.5} className="text-cyan-400" />
          </button>
        </div>

        {/* Floating Dark Menu Box */}
        <div
          className={`absolute top-20 left-4 right-4 bg-[#1a1a1a] rounded-[2rem] p-4 shadow-2xl transition-all duration-500 delay-150 ${
            mobileOpen ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-8 opacity-0 scale-95'
          }`}
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-6 py-4 rounded-[1.5rem] font-bold text-lg transition-all flex items-center justify-between ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            {/* Divider */}
            <div className="border-t border-white/10 my-2" />
            {/* Admin Login */}
            <a
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="px-6 py-4 rounded-[1.5rem] font-bold text-lg transition-all flex items-center gap-3 text-slate-400 hover:bg-white/5 hover:text-white"
            >
              <UserCircle size={22} strokeWidth={1.5} />
              Masuk Admin
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
