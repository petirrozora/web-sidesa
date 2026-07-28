'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calendar, ArrowRight, Newspaper } from 'lucide-react';
import PageHero from '../components/PageHero';
import AnimateOnScroll from '../components/AnimateOnScroll';
import ImageWithFallback from '../components/ImageWithFallback';
import { getAllBerita, seedBeritaIfEmpty, type BeritaItem } from '@/lib/berita-store';

export default function BeritaPage() {
  const [beritaList, setBeritaList] = useState<BeritaItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    seedBeritaIfEmpty().then(() => {
      getAllBerita().then(data => {
        setBeritaList(data);
        setLoaded(true);
      });
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* ========== HERO ========== */}
      <div className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center max-w-3xl">
          <AnimateOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-300 text-sm font-bold tracking-widest uppercase mb-6 shadow-xl">
              <Newspaper size={16} /> Kabar Desa
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg">
              Berita & <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Artikel</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              Informasi terkini seputar kegiatan, program, dan perkembangan Desa Sukalaksana.
            </p>
          </AnimateOnScroll>
        </div>
      </div>

      {/* ========== ARTICLE GRID ========== */}
      <div className="container mx-auto px-4 lg:px-8 -mt-12 relative z-20">
        {!loaded ? (
          <div className="text-center py-24">
            <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : beritaList.length === 0 ? (
          <AnimateOnScroll>
            <div className="text-center py-24 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Newspaper size={40} className="text-slate-300" />
              </div>
              <h3 className="text-2xl font-bold text-slate-700 mb-2">Belum Ada Berita</h3>
              <p className="text-slate-500">Artikel berita akan muncul di sini setelah admin menambahkannya.</p>
            </div>
          </AnimateOnScroll>
        ) : (
          <>
            {/* Featured / First Article */}
            <AnimateOnScroll>
              <Link href={`/berita/${beritaList[0].slug}`} className="block mb-10 group">
                <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 hover:shadow-2xl transition-all duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="h-64 md:h-auto relative overflow-hidden">
                      <ImageWithFallback
                        src={beritaList[0].image}
                        fallbackSrc="/images/placeholder.jpg"
                        alt={beritaList[0].title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-lg shadow-lg">
                          Terbaru
                        </span>
                      </div>
                    </div>
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                        <Calendar size={14} />
                        {beritaList[0].date}
                      </div>
                      <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 mb-4 group-hover:text-emerald-600 transition-colors leading-tight">
                        {beritaList[0].title}
                      </h2>
                      <p className="text-slate-500 leading-relaxed mb-6 line-clamp-3">
                        {beritaList[0].excerpt}
                      </p>
                      <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm group-hover:gap-3 transition-all">
                        Baca Selengkapnya <ArrowRight size={16} />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </AnimateOnScroll>

            {/* Rest of Articles */}
            {beritaList.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {beritaList.slice(1).map((berita, idx) => (
                  <AnimateOnScroll key={berita.id} delay={idx * 0.1}>
                    <Link href={`/berita/${berita.slug}`} className="block group h-full">
                      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 flex flex-col h-full">
                        <div className="h-52 overflow-hidden relative">
                          <ImageWithFallback
                            src={berita.image}
                            fallbackSrc="/images/placeholder.jpg"
                            alt={berita.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                        <div className="p-6 flex flex-col flex-1">
                          <div className="flex items-center gap-2 text-slate-400 text-xs mb-3">
                            <Calendar size={12} />
                            {berita.date}
                          </div>
                          <h3 className="font-bold text-slate-800 text-lg mb-3 line-clamp-2 group-hover:text-emerald-600 transition-colors leading-snug">
                            {berita.title}
                          </h3>
                          <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
                            {berita.excerpt}
                          </p>
                          <div className="flex items-center gap-1.5 text-emerald-600 text-sm font-bold pt-4 border-t border-slate-100 group-hover:gap-2.5 transition-all">
                            Baca Artikel <ArrowRight size={14} />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </AnimateOnScroll>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
