'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Clock, MapPin, Building, CreditCard } from 'lucide-react';
import gsap from 'gsap';
import { SuratType, getSuratBySlug } from '@/lib/surat-data';
import { getSettings } from '@/lib/settings-store';

export default function SuratDetailClient({ surat: serverSurat, slug }: { surat: SuratType | null; slug: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [surat, setSurat] = useState<SuratType | null>(serverSurat);

  useEffect(() => {
    // If server didn't find the surat (custom type), look it up client-side
    if (!surat) {
      const found = getSuratBySlug(slug);
      if (found) setSurat(found);
    }
  }, [slug, surat]);

  useEffect(() => {
    if (!surat) return;
    const ctx = gsap.context(() => {
      gsap.from('.stagger-animate > *', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, [surat]);

  if (!surat) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-6">📄</p>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Layanan Tidak Ditemukan</h2>
          <p className="text-slate-500 mb-6">Jenis surat yang diminta tidak tersedia.</p>
          <Link href="/layanan" className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition">
            <ArrowLeft size={18} /> Kembali ke Daftar Layanan
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20" ref={containerRef}>
      {/* ========== HEADER ========== */}
      <div className={`pt-32 pb-24 bg-gradient-to-br ${surat.accentFrom} ${surat.accentTo} text-white relative overflow-hidden`}>
        {/* Background decorations */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -ml-36 -mb-36" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <Link
            href="/layanan"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition mb-8 text-sm font-medium bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/20"
          >
            <ArrowLeft size={16} /> Kembali ke Daftar Layanan
          </Link>
          
          <div className="stagger-animate flex flex-col items-start max-w-4xl">
            <div className="text-6xl mb-6 bg-white/20 w-24 h-24 flex items-center justify-center rounded-3xl backdrop-blur-md shadow-lg shadow-black/10">
              {surat.iconEmoji}
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-md">
              {surat.title}
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl drop-shadow">
              {surat.shortDesc}
            </p>
          </div>
        </div>
      </div>

      {/* ========== CONTENT CONTENT ========== */}
      <div className="container mx-auto px-4 lg:px-8 -mt-12 relative z-20">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Main Content (Left) */}
          <div className="w-full lg:w-2/3 space-y-8 stagger-animate">
            
            {/* Deskripsi Section */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-slate-200/40 border border-slate-100">
              <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm">📄</span>
                Informasi Umum
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                {surat.deskripsi.map((paragraph: string, i: number) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Persyaratan Section */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-slate-200/40 border border-slate-100">
              <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm">📋</span>
                Persyaratan yang Dibutuhkan
              </h2>
              <ul className="space-y-4">
                {surat.persyaratan.map((req: string, i: number) => (
                  <li key={i} className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-colors">
                    <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={20} />
                    <span className="text-slate-700 font-medium">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Prosedur Section */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-slate-200/40 border border-slate-100">
              <h2 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center text-sm">🔄</span>
                Alur Pengajuan
              </h2>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                {surat.prosedur.map((step: string, i: number) => (
                  <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-100 group-hover:bg-green-500 group-hover:text-white text-slate-500 font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors duration-300 z-10">
                      {i + 1}
                    </div>
                    
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-2xl bg-white border border-slate-100 shadow-sm group-hover:shadow-md transition-shadow">
                      <p className="text-slate-600 font-medium leading-relaxed">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar (Right) */}
          <div className="w-full lg:w-1/3 stagger-animate">
            <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/40 border border-slate-100 sticky top-28">
              <h3 className="text-lg font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">
                Ringkasan Layanan
              </h3>
              
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium mb-1">Estimasi Waktu</p>
                    <p className="text-slate-800 font-bold">{surat.waktuProses}</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                    <CreditCard size={18} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium mb-1">Biaya Layanan</p>
                    <p className="text-slate-800 font-bold">{surat.biaya}</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                    <Building size={18} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium mb-1">Lokasi Proses</p>
                    <p className="text-slate-800 font-bold">{surat.dapinya}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-100">
                <Link
                  href={`https://wa.me/${getSettings().whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition shadow-lg shadow-green-600/20 flex items-center justify-center gap-2"
                >
                  Ajukan Via WhatsApp
                </Link>
                <p className="text-center text-xs text-slate-400 mt-4 leading-relaxed">
                  Layanan pengajuan langsung melalui sistem website sedang dalam tahap pengembangan.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
