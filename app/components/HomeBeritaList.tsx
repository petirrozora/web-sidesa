'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, ChevronRight } from 'lucide-react';
import { getAllBerita, seedBeritaIfEmpty } from '@/lib/berita-store';
import type { BeritaItem } from '@/lib/berita-store';
import AnimateOnScroll from './AnimateOnScroll';
import ImageWithFallback from './ImageWithFallback';

export default function HomeBeritaList({ fallbackData }: { fallbackData: any[] }) {
  const [berita, setBerita] = useState<BeritaItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    seedBeritaIfEmpty().then(() => {
      getAllBerita().then(data => {
        setBerita(data.slice(0, 3));
        setMounted(true);
      });
    });
  }, []);

  // Once mounted, always use localStorage data (which may be empty if admin deleted all).
  // Only use static fallback data before mount to prevent hydration mismatch.
  const displayData = mounted ? berita : fallbackData.slice(0, 3);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {displayData.map((item, idx) => (
        <AnimateOnScroll key={item.id} delay={idx * 0.15}>
          <Link href={`/berita/${item.slug}`} className="block h-full">
            <article className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-emerald-900/5 transition-all duration-500 border border-slate-100 h-full flex flex-col cursor-pointer">
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <ImageWithFallback
                  src={item.image}
                  fallbackSrc="/images/placeholder.jpg"
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-xl text-sm font-bold text-slate-800 shadow-sm z-20 flex items-center gap-2">
                  <Calendar size={14} className="text-emerald-600" />
                  {item.date}
                </div>
              </div>
              <div className="p-8 flex flex-col grow relative">
                {/* Hover accent line */}
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <h3 className="text-xl font-bold text-slate-800 mb-4 line-clamp-2 group-hover:text-emerald-600 transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-sm line-clamp-3 mb-6 grow leading-relaxed">
                  {item.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-emerald-600 font-bold text-sm mt-auto group-hover:gap-3 transition-all">
                  Baca Selengkapnya <ChevronRight size={16} />
                </span>
              </div>
            </article>
          </Link>
        </AnimateOnScroll>
      ))}
    </div>
  );
}
