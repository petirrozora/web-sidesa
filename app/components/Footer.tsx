'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Phone, Mail } from 'lucide-react';

// Inline SVG social icons since lucide-react v1.24 removed brand icons
const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function Footer() {
  const pathname = usePathname();

  if (pathname === '/login' || pathname.startsWith('/admin')) return null;
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-11 w-11 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-white/10 overflow-hidden p-1">
                <img src="/images/logo-sukalaksana.png" alt="Logo Desa" className="w-full h-full object-contain" />
              </div>
              <span className="text-2xl font-bold text-white">Desa Sukalaksana</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Mewujudkan desa yang mandiri, transparan, dan berdaya saing teknologi untuk kesejahteraan masyarakat.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <div className="w-1 h-5 bg-green-500 rounded-full" />
              Tautan Cepat
            </h3>
            <ul className="space-y-3">
              {[
                { href: '/profil', label: 'Profil Desa' },
                { href: '/info-grafis', label: 'Data Kependudukan' },
                { href: '/layanan', label: 'Layanan Surat' },
                { href: '/belanja', label: 'Produk UMKM' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-green-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-green-400 transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <div className="w-1 h-5 bg-green-500 rounded-full" />
              Hubungi Kami
            </h3>
            <ul className="space-y-4 mb-6">
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                  <MapPin size={16} className="text-green-400" />
                </div>
                <span className="text-sm">Jl. Sukalaksana, Bluwo 03 Sukakarya - Bekasi</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                  <Phone size={16} className="text-green-400" />
                </div>
                <span className="text-sm">(021) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                  <Mail size={16} className="text-green-400" />
                </div>
                <span className="text-sm">desasukalaksanamaju@gmail.com</span>
              </li>
            </ul>
            <div className="flex gap-3">
              <Link href="#" className="bg-slate-800 p-2.5 rounded-xl hover:bg-blue-600 transition-all duration-300 hover:scale-110 hover:shadow-lg">
                <FacebookIcon />
              </Link>
              <Link href="https://www.instagram.com/desasukalaksana_bekasi/" className="bg-slate-800 p-2.5 rounded-xl hover:bg-pink-600 transition-all duration-300 hover:scale-110 hover:shadow-lg">
                <InstagramIcon />
              </Link>
              <Link href="#" className="bg-slate-800 p-2.5 rounded-xl hover:bg-sky-500 transition-all duration-300 hover:scale-110 hover:shadow-lg">
                <TwitterIcon />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} KKN 95 UNSIKA. All rights reserved.</p>
          <p className="text-green-500/80">
            Created by <span className="font-semibold text-green-400">KKN 95 Desa Sukalaksana</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
