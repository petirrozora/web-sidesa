'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, MessageCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { suratList, getAllSurat, type SuratType } from '@/lib/surat-data';
import { getSettings } from '@/lib/settings-store';
import AnimateOnScroll from '../components/AnimateOnScroll';

gsap.registerPlugin(ScrollTrigger);

export default function LayananPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [allSurat, setAllSurat] = useState<SuratType[]>(suratList);

  useEffect(() => {
    setAllSurat(getAllSurat());
  }, []);
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.from('.layanan-hero-content > *', {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
      });

      // Cards stagger removed - we will use AnimateOnScroll instead for stability

      // Help section
      gsap.from('.help-section', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.help-section',
          start: 'top 85%',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ========== HERO ========== */}
      <div className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div ref={heroRef} className="layanan-hero-content container mx-auto px-4 lg:px-8 text-center max-w-4xl relative z-10">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-300 text-sm font-bold tracking-widest uppercase mb-6 shadow-xl">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            E-Pelayanan Desa
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg">
            Layanan Administrasi <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Desa Sukalaksana</span>
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            Informasi lengkap persyaratan dan prosedur pengurusan surat-surat administrasi kependudukan. Pilih jenis surat untuk melihat detail pengajuan.
          </p>
          <div className="flex justify-center gap-6 text-sm text-slate-400 bg-white/5 backdrop-blur-sm border border-white/10 w-fit mx-auto px-6 py-3 rounded-2xl">
            <span className="flex items-center gap-2">
              <Clock size={16} className="text-emerald-400" /> Jam layanan: 08:00 – 15:00 WIB
            </span>
            <span className="text-white/20">•</span>
            <span className="font-medium text-slate-300">Senin – Jumat</span>
          </div>
        </div>
      </div>

      {/* ========== SURAT CARDS GRID ========== */}
      <section className="py-20 relative z-20 -mt-10">
        <div ref={cardsRef} className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allSurat.map((item: SuratType, idx: number) => (
              <AnimateOnScroll key={item.slug} delay={idx * 0.1}>
                <Link href={`/layanan/${item.slug}`} className="block h-full">
                  <div className="surat-card group relative bg-white rounded-2xl border border-slate-200/80 p-8 h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 hover:border-slate-300 cursor-pointer overflow-hidden">
                    {/* Top accent line */}
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.accentFrom} ${item.accentTo} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                    {/* Emoji icon */}
                    <div className={`text-4xl mb-5 w-16 h-16 rounded-2xl flex items-center justify-center ${item.accentLight}`}>
                      {item.iconEmoji}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-slate-800 mb-3 leading-snug group-hover:text-green-700 transition-colors">
                      {item.shortTitle}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-500 text-sm leading-relaxed mb-6 grow line-clamp-3">
                      {item.shortDesc}
                    </p>

                    {/* Time estimate */}
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-5">
                      <Clock size={14} />
                      Estimasi {item.waktuProses}
                    </div>

                    {/* Arrow link */}
                    <div className="flex items-center gap-1.5 text-green-600 text-sm font-semibold group-hover:gap-2.5 transition-all w-full pt-4 border-t border-slate-100">
                      Lihat Detail & Persyaratan <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform ml-auto" />
                    </div>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ========== BANTUAN ========== */}
      <section className="pb-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="help-section relative bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 rounded-3xl p-10 md:p-14 text-center text-white overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-green-400/10 rounded-full blur-3xl -mr-40 -mt-40" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400/10 rounded-full blur-3xl -ml-32 -mb-32" />

            <div className="relative z-10">
              <div className="text-5xl mb-4">💬</div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Butuh Bantuan?</h3>
              <p className="text-green-200/80 mb-8 max-w-xl mx-auto leading-relaxed">
                Jika Anda memiliki pertanyaan tentang persyaratan atau prosedur, tim pelayanan desa siap membantu melalui WhatsApp.
              </p>
              <a
                href={`https://wa.me/${getSettings().whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-white text-green-800 rounded-full font-bold hover:bg-green-50 transition shadow-xl shadow-black/10 hover:scale-105 transform duration-200"
              >
                <MessageCircle size={20} />
                Hubungi Admin Desa
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
