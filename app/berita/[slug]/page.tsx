'use client';

import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Calendar, Share2, Newspaper } from 'lucide-react';
import { getBeritaBySlug, seedBeritaIfEmpty, type BeritaItem } from '@/lib/berita-store';
import ImageWithFallback from '@/app/components/ImageWithFallback';

export default function BeritaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const [berita, setBerita] = useState<BeritaItem | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const load = async () => {
      await seedBeritaIfEmpty();
      const found = await getBeritaBySlug(resolvedParams.slug);
      if (found) {
        setBerita(found);
      } else {
        setNotFound(true);
      }
      setLoaded(true);
    };
    load();
  }, [resolvedParams.slug]);

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (notFound || !berita) {
    return (
      <div className="min-h-screen bg-slate-50 pt-32">
        <div className="container mx-auto px-4 text-center py-24">
          <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Newspaper size={40} className="text-slate-300" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-4">Artikel Tidak Ditemukan</h1>
          <p className="text-slate-500 mb-8">Artikel yang Anda cari tidak tersedia atau telah dihapus.</p>
          <Link
            href="/berita"
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition"
          >
            <ArrowLeft size={18} /> Kembali ke Berita
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* ========== HERO IMAGE ========== */}
      <div className="relative h-[350px] md:h-[450px] overflow-hidden">
        <ImageWithFallback
          src={berita.image}
          fallbackSrc="/images/placeholder.jpg"
          alt={berita.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="container mx-auto max-w-4xl">
            <Link
              href="/berita"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white transition text-sm mb-6"
            >
              <ArrowLeft size={16} /> Kembali ke Berita
            </Link>
            <div className="flex items-center gap-3 text-white/60 text-sm mb-4">
              <Calendar size={14} />
              {berita.date}
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight drop-shadow-lg">
              {berita.title}
            </h1>
          </div>
        </div>
      </div>

      {/* ========== ARTICLE CONTENT ========== */}
      <div className="container mx-auto max-w-4xl px-4 lg:px-8 -mt-8 relative z-10">
        <article className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12 lg:p-16">
          {/* Excerpt */}
          <p className="text-xl text-slate-600 leading-relaxed mb-8 font-medium border-l-4 border-emerald-500 pl-6 italic">
            {berita.excerpt}
          </p>

          {/* Content */}
          <div className="prose prose-lg prose-slate max-w-none">
            {berita.content.split('\n').map((paragraph: string, i: number) => {
              if (!paragraph.trim()) return null;
              // Handle numbered list items
              if (/^\d+\./.test(paragraph.trim())) {
                return (
                  <div key={i} className="flex gap-3 mb-3">
                    <span className="text-emerald-600 font-bold shrink-0">{paragraph.trim().split('.')[0]}.</span>
                    <p className="text-slate-700 leading-relaxed">{paragraph.trim().substring(paragraph.trim().indexOf('.') + 2)}</p>
                  </div>
                );
              }
              // Handle bullet items
              if (paragraph.trim().startsWith('-')) {
                return (
                  <div key={i} className="flex gap-3 mb-3 pl-4">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full mt-2.5 shrink-0" />
                    <p className="text-slate-700 leading-relaxed">{paragraph.trim().substring(1).trim()}</p>
                  </div>
                );
              }
              return (
                <p key={i} className="text-slate-700 leading-relaxed mb-6 text-lg">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Share & Back */}
          <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/berita"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition"
            >
              <ArrowLeft size={18} /> Semua Berita
            </Link>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: berita.title, url: window.location.href });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Link berhasil disalin!');
                }
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-50 text-emerald-700 rounded-xl font-bold hover:bg-emerald-100 transition"
            >
              <Share2 size={18} /> Bagikan
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
